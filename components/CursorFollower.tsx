"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";

type Mode = "default" | "link" | "view";

/**
 * Landing-page micro-interaction:
 *  - an accent dot that tracks the pointer exactly
 *  - a ring that trails it on a spring, grows over interactive elements and
 *    morphs into a solid "View" bubble over elements with data-cursor="view"
 *  - drives the `.spotlight` border glow by writing --mx / --my on hovered cards
 *
 * Only runs on fine pointers (mouse / trackpad) and respects reduced motion.
 */
export default function CursorFollower() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<Mode>("default");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;

      // Spotlight glow position, relative to the hovered card
      const spot = target?.closest<HTMLElement>(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (target?.closest('[data-cursor="view"]')) setMode("view");
      else if (target?.closest("a, button, [role='button'], [data-cursor='link']"))
        setMode("link");
      else setMode("default");
    };
    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringSize = mode === "view" ? 88 : mode === "link" ? 56 : 34;

  return createPortal(
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      {/* Trailing ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        className="absolute left-0 top-0"
      >
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.85 : 1,
            backgroundColor:
              mode === "view"
                ? "rgba(34,224,106,1)"
                : mode === "link"
                  ? "rgba(34,224,106,0.12)"
                  : "rgba(34,224,106,0)",
            borderColor:
              mode === "default" ? "rgba(34,224,106,0.55)" : "rgba(34,224,106,0.9)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          style={{ x: "-50%", y: "-50%" }}
          className="rounded-full border flex items-center justify-center backdrop-blur-[1px]"
        >
          <motion.span
            animate={{ opacity: mode === "view" ? 1 : 0, scale: mode === "view" ? 1 : 0.5 }}
            transition={{ duration: 0.2 }}
            className="text-[11px] font-semibold uppercase tracking-[0.15em] text-black"
          >
            View
          </motion.span>
        </motion.div>
      </motion.div>

      {/* Precise dot */}
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <motion.div
          animate={{
            opacity: visible && mode !== "view" ? 1 : 0,
            scale: mode === "link" ? 0.5 : 1,
          }}
          transition={{ duration: 0.15 }}
          style={{ x: "-50%", y: "-50%" }}
          className="w-1.5 h-1.5 rounded-full bg-accent shadow-[0_0_12px_rgba(34,224,106,0.9)]"
        />
      </motion.div>
    </div>,
    document.body
  );
}
