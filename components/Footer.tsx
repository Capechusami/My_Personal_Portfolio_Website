"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Linkedin, Send, ArrowUpRight, Instagram, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Mark } from "./Logo";

export default function Footer() {
  const [q, setQ] = useState("");
  const [sent, setSent] = useState(false);

  function ask(e: React.FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    setSent(true);
    setQ("");
    setTimeout(() => setSent(false), 3000);
  }

  return (
    <footer className="mt-24 border-t border-line">
      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent/20 via-panel to-panel border border-line p-10 md:p-16 mt-10 text-center"
      >
        <div className="absolute inset-0 noise opacity-30 pointer-events-none" />
        <p className="text-accent text-sm uppercase tracking-[0.25em]">Let&apos;s collaborate</p>
        <h2 className="mt-3 font-display text-4xl md:text-6xl tracking-tight text-balance">
          Let&apos;s Grow Your <span className="highlight-pill">Business</span>
          <br className="hidden sm:block" /> Together
        </h2>
        <p className="mt-4 text-muted max-w-xl mx-auto">
          Crafting high-performance websites and modern digital solutions.
        </p>
        <Link
          href="/contact"
          className="group mt-8 inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-5 py-2.5 rounded-full hover:shadow-glow transition-shadow"
        >
          <span className="w-8 h-8 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
            <ArrowUpRight size={16} />
          </span>
          Contact Me
        </Link>
      </motion.div>

      {/* Lower */}
      <div className="grid lg:grid-cols-4 gap-10 py-14">
        {/* About */}
        <div className="lg:col-span-2">
          <Link href="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center font-bold font-display">
              S
            </span>
            <span className="font-display text-lg">
              samuel<span className="text-accent">.</span>dev
            </span>
          </Link>
          <p className="mt-5 text-muted max-w-md text-sm leading-relaxed">
            Creating fast, secure, and user-focused websites that boost
            engagement, strengthen online presence, and drive measurable
            results.
          </p>
          <div className="mt-5 flex items-center gap-2">
            {[
              { Icon: MessageCircle, href: "https://wa.me/+251926836442", label: "WhatsApp" },
              { Icon: Send, href: "https://t.me/stdgm", label: "Telegram" },
              { Icon: Instagram, href: "https://www.instagram.com/invites/contact/?igsh=1wpp3r1jlzc8p&utm_content=raukzmz", label: "Instagram" },
              { Icon: Linkedin, href: "http://www.linkedin.com/in/samuel-tesfachew", label: "LinkedIn" },
            ].map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-full border border-line flex items-center justify-center text-white/70 hover:bg-accent hover:text-black hover:border-accent transition-colors"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-white/90">Quick Links</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Services", "/services"],
              ["Blogs", "/blogs"],
              ["Contact Us", "/contact"],
            ].map(([l, h]) => (
              <li key={l}>
                <Link href={h} className="hover:text-accent transition-colors">
                  {l}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Ask */}
        <div>
          <h4 className="text-sm uppercase tracking-wider text-white/90">Ask Me Anything</h4>
          <form onSubmit={ask} className="mt-4 relative">
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Type your question…"
              className="w-full bg-bg border border-line rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-accent transition-colors"
            />
            <button
              type="submit"
              aria-label="send"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center hover:shadow-glow"
            >
              <Send size={14} />
            </button>
          </form>
          {sent && (
            <p className="mt-3 text-xs text-accent">Thanks! I&apos;ll reply by email.</p>
          )}
          <p className="mt-3 text-xs text-muted">
            Or email{" "}
            <a href="mailto:hello@samuel.dev" className="text-accent">
              hello@samuel.dev
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-line py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted">
        <p>© {new Date().getFullYear()} Samuel. All rights reserved.</p>
        <p>
          Built with <span className="text-accent">Next.js</span> & lots of coffee.
        </p>
      </div>
    </footer>
  );
}
