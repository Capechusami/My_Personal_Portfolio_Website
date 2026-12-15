"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, Star } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { services } from "@/lib/services";

export default function ServicesPage() {
  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="Services"
        title={
          <>
            What I can <span className="highlight-pill">help</span> you build.
          </>
        }
        description="From early-stage MVPs to scaling design systems — pick a service or combine them into a full sprint."
      />

      <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.article
            key={s.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="spotlight group relative bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/60 transition-colors flex flex-col"
          >
            {/* Banner */}
            <Link
              href={`/services/${s.slug}`}
              className="relative block aspect-[16/10] overflow-hidden"
            >
              <Image
                src={s.banner}
                alt={s.title}
                fill
                sizes="(max-width:1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent" />
              <div className="absolute top-3 left-3 w-11 h-11 rounded-xl bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center text-accent">
                <s.icon size={20} />
              </div>
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                <ArrowUpRight size={16} />
              </div>
            </Link>

            {/* Body */}
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-display text-lg leading-snug min-h-[3rem]">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                {s.short}
              </p>

              <div className="mt-5 pt-5 border-t border-line space-y-2 text-xs text-muted">
                <div className="flex items-center gap-2">
                  <Clock size={13} className="text-accent" /> {s.delivery}
                </div>
                <div className="flex items-center gap-2">
                  <span className="flex items-center gap-0.5 text-accent">
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} size={12} fill="currentColor" />
                    ))}
                  </span>
                  {s.rating}
                </div>
              </div>

              <Link
                href={`/services/${s.slug}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent group/link self-start"
              >
                See Details
                <ArrowUpRight
                  size={14}
                  className="group-hover/link:rotate-45 transition-transform"
                />
              </Link>
            </div>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="spotlight mt-12 bg-panel border border-line rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <h3 className="font-display text-2xl">Ready to start?</h3>
          <p className="text-muted text-sm mt-1">
            Tell me about your project — I&apos;ll get back within 24 hours.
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
