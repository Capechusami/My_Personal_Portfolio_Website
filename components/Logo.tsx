"use client";

import Link from "next/link";

/**
 * Capechu wordmark logo.
 * - Each letter is split: top half green (#36F082), bottom half white.
 * - A floating wave passes horizontally through the letters.
 */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="Capechu — home"
      className={`group inline-flex items-center gap-2 select-none ${className}`}
    >
      <Mark size={36} />
      <svg
        viewBox="0 0 220 56"
        width="120"
        height="32"
        className="overflow-visible"
        aria-hidden
      >
        <defs>
          <linearGradient id="cap-split" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#36F082" />
            <stop offset="50%" stopColor="#36F082" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
          <mask id="cap-mask">
            <rect width="220" height="56" fill="white" />
            <path
              d="M0 30 Q 18 20, 36 30 T 72 30 T 108 30 T 144 30 T 180 30 T 220 30"
              stroke="black"
              strokeWidth="3"
              fill="none"
              className="cap-wave"
            />
          </mask>
        </defs>

        <g
          fill="url(#cap-split)"
          mask="url(#cap-mask)"
          fontFamily="var(--font-display), 'Space Grotesk', sans-serif"
          fontSize="38"
          fontWeight="700"
          letterSpacing="-1"
        >
          <text x="0" y="40">Capechu</text>
        </g>

        {/* drawn wave on top (animated) */}
        <path
          d="M0 30 Q 18 20, 36 30 T 72 30 T 108 30 T 144 30 T 180 30 T 220 30"
          stroke="#36F082"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.85"
          className="cap-wave-stroke"
        />
      </svg>
      <style jsx>{`
        :global(.cap-wave-stroke) {
          stroke-dasharray: 6 4;
          animation: capWave 3s linear infinite;
        }
        @keyframes capWave {
          to {
            stroke-dashoffset: -20;
          }
        }
      `}</style>
    </Link>
  );
}

/**
 * Round "C" mark. Used as favicon-style avatar / mobile logo.
 * Half-green ring with a subtle floating dot for personality.
 */
export function Mark({ size = 36 }: { size?: number }) {
  const s = size;
  return (
    <span
      className="relative inline-flex items-center justify-center"
      style={{ width: s, height: s }}
      aria-hidden
    >
      <svg viewBox="0 0 40 40" width={s} height={s}>
        <defs>
          <linearGradient id="c-mark-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#36F082" />
            <stop offset="100%" stopColor="#22E06A" />
          </linearGradient>
        </defs>
        {/* outer ring */}
        <circle cx="20" cy="20" r="19" fill="url(#c-mark-grad)" />
        {/* inner cut */}
        <circle cx="20" cy="20" r="14" fill="#0A0F0C" />
        {/* C arc opening */}
        <path
          d="M 28 12 A 10 10 0 1 0 28 28"
          fill="none"
          stroke="#36F082"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        {/* floating dot */}
        <circle cx="30" cy="20" r="2" fill="#FFFFFF" className="c-dot" />
      </svg>
      <style jsx>{`
        :global(.c-dot) {
          animation: cDot 2.4s ease-in-out infinite;
          transform-origin: center;
        }
        @keyframes cDot {
          0%,
          100% {
            transform: translateY(-1px);
            opacity: 0.8;
          }
          50% {
            transform: translateY(2px);
            opacity: 1;
          }
        }
      `}</style>
    </span>
  );
}
