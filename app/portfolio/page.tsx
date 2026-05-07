"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { portfolio, portfolioCategories } from "@/lib/portfolio";

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const list =
    active === "All" ? portfolio : portfolio.filter((p) => p.category === active);

  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Selected <span className="highlight-pill">work</span> from recent projects.
          </>
        }
        description="A focused selection of real, shipped projects — websites, web apps, and product UI/UX design."
      />

      <div className="mt-10 flex items-center gap-2 flex-wrap">
        {portfolioCategories.map((f) => (
          <button
            key={f}
            onClick={() => setActive(f)}
            className={`text-sm px-4 py-2 rounded-full border transition-all ${
              active === f
                ? "bg-accent text-black border-accent"
                : "border-line text-white/80 hover:border-white/30"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((p, i) => {
          const CardWrapper = ({ children }: { children: React.ReactNode }) =>
            p.external ? (
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                {children}
              </a>
            ) : (
              <Link href={p.href} className="block">
                {children}
              </Link>
            );

          return (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group relative rounded-2xl overflow-hidden border border-line bg-panel hover:border-accent/60 transition-colors"
            >
              <CardWrapper>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    sizes="(max-width:1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10">
                      {p.category}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                    {p.external ? <ExternalLink size={15} /> : <ArrowUpRight size={16} />}
                  </div>
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <h3 className="font-display text-base leading-snug">{p.title}</h3>
                  <ArrowUpRight
                    size={18}
                    className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0"
                  />
                </div>
              </CardWrapper>
            </motion.article>
          );
        })}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 bg-panel border border-line rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <h3 className="font-display text-2xl">Have a project in mind?</h3>
          <p className="text-muted text-sm mt-1">
            Let&apos;s collaborate on something great — I usually reply within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-4 py-2 rounded-full hover:shadow-glow transition-shadow"
        >
          <span className="w-7 h-7 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
            <ArrowUpRight size={15} />
          </span>
          Start a project
        </Link>
      </motion.div>
    </section>
  );
}
