"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Wordmark } from "./Logo";
import MobileMenu from "./MobileMenu";

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    // Tick exactly on each minute boundary so the displayed minute is never stale.
    let id: ReturnType<typeof setTimeout>;
    const schedule = () => {
      const msToNextMinute = 60_000 - (Date.now() % 60_000);
      id = setTimeout(() => {
        setNow(new Date());
        schedule();
      }, msToNextMinute + 50);
    };
    schedule();
    return () => clearTimeout(id);
  }, []);
  return now;
}

export default function TopBar() {
  const now = useNow();
  const day = now?.toLocaleDateString("en-US", { weekday: "short" });
  const date = now?.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  const time = now?.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between pointer-events-none">
      {/* Left: Logo */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pointer-events-auto"
      >
        <Wordmark />
      </motion.div>

      {/* Center (desktop): mini profile chip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="pointer-events-auto hidden md:flex items-center gap-2.5 absolute left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full glass border border-line"
      >
        <span className="relative w-7 h-7 rounded-full overflow-hidden border border-line">
          <Image
            src="/profile.jpg"
            alt="Samuel Tesfachew"
            fill
            sizes="28px"
            className="object-cover grayscale"
          />
        </span>
        <span className="text-xs font-medium tracking-tight">
          Samuel Tesfachew
        </span>
        <span className="hidden lg:flex relative w-1.5 h-1.5">
          <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
          <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-accent" />
        </span>
      </motion.div>

      {/* Right: time (desktop) + mobile menu */}
      <div className="flex items-center gap-3 pointer-events-auto">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="hidden lg:block text-right text-xs text-muted leading-tight font-mono"
        >
          {now ? (
            <>
              <div>{day}, {date}</div>
              <div className="text-white/90">{time}</div>
            </>
          ) : (
            <div className="opacity-0">--</div>
          )}
        </motion.div>

        <MobileMenu />
      </div>
    </header>
  );
}
