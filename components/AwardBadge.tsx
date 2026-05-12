"use client";

import { motion } from "framer-motion";

export default function AwardBadge({ size = 180 }: { size?: number }) {
  const text = "AVAILABLE FOR HIRE • LET'S BUILD TOGETHER • ";
  const chars = text.split("");
  return (
    <div
      className="relative"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Outer rotating text ring */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
      >
        <defs>
          <path
            id="badge-circle"
            d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0"
          />
        </defs>
        <text
          fill="#22E06A"
          fontFamily="var(--font-display), sans-serif"
          fontSize="13"
          fontWeight="600"
          letterSpacing="2"
        >
          <textPath href="#badge-circle">
            {chars.join("")}
          </textPath>
        </text>
      </motion.svg>

      {/* Center 3D ribbon-ish core */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
      >
        <div
          className="w-[58%] h-[58%] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, #6BFFA0 0%, #22E06A 35%, #0E8C3D 75%, #06521F 100%)",
            boxShadow:
              "inset -8px -10px 20px rgba(0,0,0,0.45), inset 8px 8px 18px rgba(255,255,255,0.18), 0 0 40px rgba(34,224,106,0.45)",
          }}
        />
      </motion.div>
    </div>
  );
}
