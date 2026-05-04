"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Linkedin, Twitter, Send } from "lucide-react";

export default function ProfileCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full bg-panel rounded-[28px] border border-line p-3 md:p-4 overflow-hidden"
    >
      {/* portrait container */}
      <div className="relative rounded-[22px] overflow-hidden aspect-[4/5] bg-black">
        <Image
          src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=1200&auto=format&fit=crop"
          alt="Portrait of Isak"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover grayscale contrast-[1.05] brightness-[0.9]"
        />

        {/* logo top-left */}
        <div className="absolute top-3 left-3 w-9 h-9 rounded-full bg-white/10 backdrop-blur border border-white/15 flex items-center justify-center">
          <span className="text-accent text-lg font-display">◎</span>
        </div>

        {/* social stack top-right */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {[Twitter, Linkedin, Send].map((Icon, i) => (
            <motion.a
              key={i}
              href="#"
              whileHover={{ y: -2, scale: 1.05 }}
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur border border-white/15 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-colors"
              aria-label="social"
            >
              <Icon size={15} />
            </motion.a>
          ))}
        </div>

        {/* available for work — vertical */}
        <div className="absolute left-3 bottom-3 [writing-mode:vertical-rl] rotate-180 text-[11px] tracking-wider text-white/85 flex items-center gap-2">
          <span className="relative flex w-2 h-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
          </span>
          available for Work
        </div>
      </div>

      {/* bottom info */}
      <div className="px-2 pt-5 pb-2">
        <h2 className="font-display text-2xl md:text-[26px] tracking-tight">
          Hey There <span className="inline-block animate-floaty">👋</span>,
          <br />
          I&apos;m <span className="text-accent">Samuel</span>
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted max-w-[36ch]">
          A skilled WordPress developer & full-stack engineer crafting
          responsive, fast-loading, SEO-optimized websites.
        </p>

        <div className="mt-5 flex items-center gap-3 flex-wrap">
          <a
            href="/cv.pdf"
            className="group flex items-center gap-2 bg-accent text-black font-medium pl-1.5 pr-4 py-1.5 rounded-full hover:shadow-glow transition-shadow"
          >
            <span className="w-7 h-7 rounded-full bg-black text-accent flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
              <Download size={14} />
            </span>
            <span className="text-sm">Download CV</span>
          </a>
          <Link
            href="/contact"
            className="flex items-center gap-1.5 text-sm text-white/80 hover:text-accent px-2"
          >
            Hire me <ArrowUpRight size={14} />
          </Link>
        </div>

        <div className="mt-4 inline-flex items-center gap-2 text-[11px] px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent">
          <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
          Elementor Expert
        </div>
      </div>
    </motion.div>
  );
}
