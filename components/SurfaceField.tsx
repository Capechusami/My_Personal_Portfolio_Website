"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Interactive page surface: a faint dot grid behind the landing page.
 *  - dots near the cursor glow accent-green, grow and are pushed softly away
 *    (like pressing into a soft surface)
 *  - clicking sends a ripple wave travelling through the grid
 *
 * Renders to a single fixed canvas, only animates while something is moving,
 * pauses when the tab is hidden, and is disabled for touch / reduced motion.
 */
export default function SurfaceField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GAP = 30; // grid spacing (px)
    const RADIUS = 170; // cursor influence radius (px)
    const PUSH = 14; // max displacement (px)
    const ACCENT = [34, 224, 106];

    let w = 0;
    let h = 0;
    let dpr = 1;
    const target = { x: -9999, y: -9999 };
    const mouse = { x: -9999, y: -9999 };
    let presence = 0; // 0..1 fades the effect in/out when the pointer enters/leaves
    let presenceTarget = 0;
    const ripples: { x: number; y: number; t: number }[] = [];
    let raf = 0;
    let running = false;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const draw = (now: number) => {
      ctx.clearRect(0, 0, w, h);
      const r2 = RADIUS * RADIUS;

      for (let gy = GAP / 2; gy < h + GAP; gy += GAP) {
        for (let gx = GAP / 2; gx < w + GAP; gx += GAP) {
          let x = gx;
          let y = gy;
          let glow = 0;

          // Cursor "press"
          const dx = gx - mouse.x;
          const dy = gy - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (presence > 0 && d2 < r2) {
            const d = Math.sqrt(d2) || 1;
            const f = (1 - d / RADIUS) ** 2 * presence;
            x += (dx / d) * PUSH * f;
            y += (dy / d) * PUSH * f;
            glow = f;
          }

          // Click ripples: a bright band expanding outward
          for (const rp of ripples) {
            const age = (now - rp.t) / 1000;
            const front = age * 620;
            const rd = Math.hypot(gx - rp.x, gy - rp.y);
            const band = 1 - Math.abs(rd - front) / 46;
            if (band > 0) {
              const fade = Math.max(0, 1 - age / 1.4);
              const k = band * fade;
              const d = rd || 1;
              x += ((gx - rp.x) / d) * 6 * k;
              y += ((gy - rp.y) / d) * 6 * k;
              glow = Math.max(glow, k * 0.9);
            }
          }

          const size = 1 + glow * 2.2;
          if (glow > 0.02) {
            ctx.fillStyle = `rgba(${ACCENT[0]},${ACCENT[1]},${ACCENT[2]},${0.12 + glow * 0.85})`;
          } else {
            ctx.fillStyle = "rgba(255,255,255,0.075)";
          }
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Soft light pool under the cursor
      if (presence > 0.01) {
        const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, RADIUS * 1.6);
        g.addColorStop(0, `rgba(34,224,106,${0.07 * presence})`);
        g.addColorStop(1, "rgba(34,224,106,0)");
        ctx.fillStyle = g;
        ctx.fillRect(mouse.x - RADIUS * 1.6, mouse.y - RADIUS * 1.6, RADIUS * 3.2, RADIUS * 3.2);
      }
    };

    const tick = (now: number) => {
      // Ease the rendered position toward the real pointer for a fluid trail
      mouse.x += (target.x - mouse.x) * 0.18;
      mouse.y += (target.y - mouse.y) * 0.18;
      presence += (presenceTarget - presence) * 0.12;
      for (let i = ripples.length - 1; i >= 0; i--) {
        if (now - ripples[i].t > 1600) ripples.splice(i, 1);
      }

      draw(now);

      const settled =
        Math.abs(target.x - mouse.x) < 0.3 &&
        Math.abs(target.y - mouse.y) < 0.3 &&
        Math.abs(presenceTarget - presence) < 0.01 &&
        ripples.length === 0;
      if (settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!running && !document.hidden) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (presence < 0.01 && presenceTarget === 0) {
        // Jump straight to the pointer on entry so it doesn't sweep in from afar
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
      target.x = e.clientX;
      target.y = e.clientY;
      presenceTarget = 1;
      kick();
    };
    const onLeave = () => {
      presenceTarget = 0;
      kick();
    };
    const onDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, t: performance.now() });
      if (ripples.length > 4) ripples.shift();
      kick();
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        running = false;
      }
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [mounted]);

  if (!mounted) return null;
  return createPortal(
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />,
    document.body
  );
}
