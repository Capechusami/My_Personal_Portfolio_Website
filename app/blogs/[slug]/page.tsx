"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams, notFound } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Calendar, Clock } from "lucide-react";
import { getBlogBySlug, blogs } from "@/lib/blogs";

export default function BlogDetailPage() {
  const params = useParams<{ slug: string }>();
  const post = getBlogBySlug(params.slug);
  if (!post) return notFound();

  const others = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <article className="max-w-[1100px] mx-auto pb-20">
      <Link
        href="/blogs"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
      >
        <ArrowLeft size={14} /> All articles
      </Link>

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mt-6"
      >
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="px-2.5 py-1 rounded-full border border-accent/30 text-accent">
            {post.tag}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar size={12} /> {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} /> {post.read}
          </span>
        </div>
        <h1 className="mt-4 font-display text-3xl md:text-5xl tracking-tight leading-[1.05] text-balance">
          {post.title}
        </h1>
        <p className="mt-4 text-muted text-lg max-w-3xl">{post.excerpt}</p>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="relative mt-10 aspect-[16/9] rounded-3xl overflow-hidden border border-line bg-panel"
      >
        <Image
          src={post.cover}
          alt={post.title}
          fill
          priority
          sizes="(max-width:1024px) 100vw, 1100px"
          className="object-cover"
        />
      </motion.div>

      <div className="mt-12 prose-portfolio max-w-3xl mx-auto">
        {post.body.map((block, i) => {
          if (block.type === "p") {
            return (
              <p
                key={i}
                className="mt-6 text-white/85 leading-relaxed text-[17px]"
              >
                {block.content}
              </p>
            );
          }
          if (block.type === "h2") {
            return (
              <h2
                key={i}
                className="mt-12 font-display text-2xl md:text-3xl tracking-tight"
              >
                {block.content}
              </h2>
            );
          }
          if (block.type === "list") {
            return (
              <ul key={i} className="mt-6 space-y-3">
                {block.items.map((item, k) => (
                  <li
                    key={k}
                    className="flex gap-3 items-start text-white/85 leading-relaxed"
                  >
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-accent flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          }
          if (block.type === "quote") {
            return (
              <blockquote
                key={i}
                className="mt-10 border-l-4 border-accent pl-6 py-2 italic text-xl text-white/90"
              >
                {block.content}
              </blockquote>
            );
          }
          return null;
        })}
      </div>

      {/* CTA */}
      <div className="spotlight mt-16 bg-panel border border-line rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl">Want a website like this?</h3>
          <p className="text-muted text-sm mt-1">
            I help businesses ship fast, beautiful, conversion-focused sites.
          </p>
        </div>
        <Link
          href="/contact"
          className="group inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-5 py-2.5 rounded-full hover:shadow-glow transition-shadow"
        >
          <span className="w-8 h-8 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
            <ArrowUpRight size={15} />
          </span>
          Start a project
        </Link>
      </div>

      {/* Related */}
      <section className="mt-20">
        <h2 className="font-display text-2xl md:text-3xl">Continue reading</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/blogs/${o.slug}`}
              className="spotlight group bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/60 transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={o.cover}
                  alt={o.title}
                  fill
                  sizes="(max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="text-xs text-muted">{o.date}</div>
                <h3 className="mt-2 font-display text-base leading-snug">
                  {o.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
