"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";

const UPWORK_URL =
  "https://www.upwork.com/freelancers/~01fc38a8fe4cea92fd";
const LINKEDIN_URL = "https://www.linkedin.com/in/samuel-tesfachew/";
const GITHUB_URL = "https://github.com/Capechusami";
const CV_URL =
  "https://drive.google.com/file/d/1w74fsASDV3wAJ5_UL-cgPiCCC9Xfhwgu/view?usp=sharing";

// Upwork green logo (simple-icons-style path)
function UpworkIcon({ size = 15 }: { size?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      aria-hidden
    >
      <path d="M18.561 13.158c-1.102 0-2.135-.467-3.074-1.227l.228-1.076.008-.042c.207-1.143.849-3.06 2.839-3.06 1.492 0 2.703 1.212 2.703 2.703-.001 1.489-1.212 2.702-2.704 2.702zm0-8.14c-2.539 0-4.51 1.649-5.31 4.366-1.22-1.834-2.148-4.036-2.687-5.892H7.828v7.112c-.002 1.406-1.141 2.546-2.547 2.548-1.405-.002-2.543-1.143-2.545-2.548V3.492H0v7.112c0 2.914 2.37 5.303 5.281 5.303 2.913 0 5.283-2.389 5.283-5.303v-1.19c.529 1.107 1.182 2.229 1.974 3.221l-1.673 7.873h2.797l1.213-5.71c1.063.679 2.285 1.109 3.686 1.109 3 0 5.439-2.452 5.439-5.45 0-3-2.439-5.439-5.439-5.439z" />
    </svg>
  );
}

const socials = [
  { Icon: UpworkIcon, href: UPWORK_URL, label: "Upwork" },
  { Icon: Linkedin, href: LINKEDIN_URL, label: "LinkedIn" },
  { Icon: Github, href: GITHUB_URL, label: "GitHub" },
];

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
          alt="Portrait of Samuel Tesfachew"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 420px"
          className="object-cover grayscale contrast-[1.05] brightness-[0.9]"
        />

        {/* corner status */}
        <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-[10px] bg-black/55 backdrop-blur border border-white/15">
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
            <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-accent" />
          </span>
          Open to work
        </div>

        {/* social stack top-right */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {socials.map(({ Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2, scale: 1.05 }}
              className="w-9 h-9 rounded-full bg-white/10 backdrop-blur border border-white/15 flex items-center justify-center text-white hover:bg-accent hover:text-black hover:border-accent transition-colors"
              aria-label={label}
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
        <h2 className="font-display text-2xl md:text-[26px] tracking-tight leading-[1.15]">
          Hey, I&apos;m{" "}
          <span className="text-accent">Samuel</span>{" "}
          <span className="inline-block animate-floaty">👋</span>
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          <span className="text-white">UI/UX Designer</span> &amp;{" "}
          <span className="text-white">Full-Stack Developer</span> with deep
          WordPress expertise — turning ideas into fast, beautiful, conversion-
          focused websites.
        </p>

        <div className="mt-5 flex items-center gap-3 flex-wrap">
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 bg-accent text-black font-medium pl-1.5 pr-4 py-1.5 rounded-full hover:shadow-glow transition-shadow"
          >
            <span className="w-7 h-7 rounded-full bg-black text-accent flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
              <Download size={14} />
            </span>
            <span className="text-sm">Download CV</span>
          </a>
          <a
            href={UPWORK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm text-white/80 hover:text-accent px-2 transition-colors"
          >
            Hire me <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
