"use client";

import { motion } from "framer-motion";

export default function Ribbon() {
  return (
    <motion.svg
      viewBox="0 0 600 280"
      className="w-full h-auto"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden
    >
      <defs>
        <linearGradient id="rg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#6BFFA0" />
          <stop offset="0.5" stopColor="#22E06A" />
          <stop offset="1" stopColor="#0E8C3D" />
        </linearGradient>
        <linearGradient id="rg2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22E06A" />
          <stop offset="1" stopColor="#0A4A22" />
        </linearGradient>
        <filter id="rsoft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>

      <motion.path
        d="M 30 160 C 130 60, 240 60, 320 150 C 380 220, 470 230, 560 150"
        stroke="url(#rg1)"
        strokeWidth="34"
        strokeLinecap="round"
        fill="none"
        filter="url(#rsoft)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeInOut" }}
      />
      <motion.path
        d="M 30 160 C 130 60, 240 60, 320 150 C 380 220, 470 230, 560 150"
        stroke="url(#rg2)"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: "easeInOut", delay: 0.1 }}
      />
    </motion.svg>
  );
}
