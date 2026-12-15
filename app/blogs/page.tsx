"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { blogs } from "@/lib/blogs";

export default function BlogsPage() {
  const [featured, ...rest] = blogs;
  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="Blogs"
        title={
          <>
            Notes on <span className="highlight-pill">design</span>{" "}
            & engineering.
          </>
        }
        description="Essays, breakdowns, and short reads from my day-to-day shipping product."
      />

      {/* Featured */}
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="spotlight mt-12 grid lg:grid-cols-2 gap-6 bg-panel border border-line rounded-2xl overflow-hidden group"
      >
        <Link
          href={`/blogs/${featured.slug}`}
          className="relative block aspect-[16/11] lg:aspect-auto lg:min-h-[360px]"
        >
          <Image
            src={featured.cover}
            alt={featured.title}
            fill
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </Link>
        <div className="p-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 text-xs text-muted">
            <span className="px-2 py-1 rounded-full border border-line text-accent">
              {featured.tag}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} /> {featured.read}
            </span>
            <span>•</span>
            <span>{featured.date}</span>
          </div>
          <h2 className="mt-4 font-display text-3xl lg:text-4xl leading-tight">
            {featured.title}
          </h2>
          <p className="mt-3 text-muted">{featured.excerpt}</p>
          <Link
            href={`/blogs/${featured.slug}`}
            className="mt-6 inline-flex items-center gap-2 text-accent group/link"
          >
            Read article
            <ArrowUpRight
              size={16}
              className="group-hover/link:rotate-45 transition-transform"
            />
          </Link>
        </div>
      </motion.article>

      {/* Grid */}
      <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {rest.map((p, i) => (
          <motion.article
            key={p.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="spotlight group bg-panel border border-line rounded-2xl overflow-hidden"
          >
            <Link href={`/blogs/${p.slug}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.cover}
                  alt={p.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-muted">
                  <span className="text-accent">{p.tag}</span>
                  <span>•</span>
                  <span>{p.date}</span>
                </div>
                <h3 className="mt-2 font-display text-lg leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-muted line-clamp-2">{p.excerpt}</p>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
