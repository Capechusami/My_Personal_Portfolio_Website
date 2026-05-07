"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          key="btt"
          onClick={toTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -6, 0],
          }}
          exit={{ opacity: 0, scale: 0.5 }}
          transition={{
            opacity: { duration: 0.25 },
            scale: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 2.4, repeat: Infinity, ease: "easeInOut" },
          }}
          whileHover={{ scale: 1.1, y: -8 }}
          whileTap={{ scale: 0.92 }}
          className="group fixed z-40 bottom-5 right-5 sm:bottom-7 sm:right-7 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-accent text-black flex items-center justify-center shadow-glow ring-1 ring-black/10 hover:shadow-[0_0_28px_rgba(54,240,130,0.7)] transition-shadow"
        >
          {/* Wave halo ring 1 */}
          <span className="pointer-events-none absolute inset-0 rounded-full bg-accent/40 animate-ping" />
          {/* Wave halo ring 2 (delayed) */}
          <span
            className="pointer-events-none absolute inset-0 rounded-full bg-accent/30 animate-ping"
            style={{ animationDelay: "0.6s" }}
          />
          {/* Animated arrow with gentle bounce on hover */}
          <motion.span
            className="relative z-10 flex items-center justify-center"
            animate={{ y: [0, -2, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowUp size={18} strokeWidth={2.6} />
          </motion.span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
