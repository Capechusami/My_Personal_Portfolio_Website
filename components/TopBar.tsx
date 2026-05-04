"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function useNow() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function TopBar() {
  const now = useNow();
  const day = now?.toLocaleDateString("en-US", { weekday: "short" });
  const date = now?.toLocaleDateString("en-US", { month: "short", day: "2-digit" });
  const time = now?.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

  return (
    <header className="fixed top-0 left-0 right-0 z-30 px-4 md:px-6 lg:px-8 py-4 flex items-center justify-between pointer-events-none">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="pointer-events-auto"
      >
        <Link href="/" className="flex items-center gap-2 group">
          <span className="relative w-9 h-9 rounded-full bg-accent flex items-center justify-center text-black font-bold">
            <span className="font-display text-sm">S</span>
          </span>
          <span className="hidden sm:block font-display tracking-tight text-sm">
            samuel<span className="text-accent">.</span>dev
          </span>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="pointer-events-auto text-right text-xs text-muted leading-tight font-mono"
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
    </header>
  );
}
