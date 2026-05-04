"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useParams, notFound } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Star,
  DollarSign,
  Zap,
  Plus,
  Minus,
} from "lucide-react";
import { getServiceBySlug, services } from "@/lib/services";

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const service = getServiceBySlug(params.slug);
  if (!service) return notFound();

  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <article className="max-w-[1320px] mx-auto pb-20">
      {/* Back link */}
      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
      >
        <ArrowLeft size={14} /> All services
      </Link>

      {/* Hero */}
      <div className="mt-6 grid lg:grid-cols-[1.2fr_1fr] gap-8 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[16/10] lg:aspect-auto rounded-2xl overflow-hidden border border-line bg-panel"
        >
          <Image
            src={service.banner}
            alt={service.title}
            fill
            priority
            sizes="(max-width:1024px) 100vw, 60vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent" />
          <div className="absolute top-4 left-4 inline-flex items-center gap-2">
            <span className="w-11 h-11 rounded-xl bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center text-accent">
              <Icon size={20} />
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-panel border border-line rounded-2xl p-8 flex flex-col"
        >
          <p className="text-accent text-xs uppercase tracking-[0.25em]">
            Service
          </p>
          <h1 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.1] text-balance">
            {service.title}
          </h1>
          <p className="mt-4 text-muted leading-relaxed">{service.short}</p>

          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Clock size={15} />
              </span>
              <span className="text-muted">Delivery</span>
              <span className="ml-auto font-medium">{service.delivery}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Star size={15} fill="currentColor" />
              </span>
              <span className="text-muted">Rating</span>
              <span className="ml-auto font-medium">{service.rating}</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <DollarSign size={15} />
              </span>
              <span className="text-muted">Starting at</span>
              <span className="ml-auto font-medium">{service.startingPrice}</span>
            </li>
          </ul>

          <div className="mt-8 flex items-center gap-3 flex-wrap">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-5 py-2.5 rounded-full hover:shadow-glow transition-shadow"
            >
              <span className="w-8 h-8 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight size={15} />
              </span>
              Hire me for this
            </Link>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line text-sm hover:border-accent hover:text-accent transition-colors"
            >
              See related work <ArrowUpRight size={14} />
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Description */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5 }}
        className="mt-16 grid lg:grid-cols-[1fr_1.4fr] gap-10"
      >
        <div>
          <p className="text-accent text-xs uppercase tracking-[0.25em]">
            Overview
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.1]">
            What you get.
          </h2>
        </div>
        <div className="space-y-4 text-muted leading-relaxed">
          {service.description.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </motion.section>

      {/* Deliverables + Tech */}
      <section className="mt-16 grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="bg-panel border border-line rounded-2xl p-8"
        >
          <h3 className="font-display text-xl">What's included</h3>
          <ul className="mt-5 space-y-3">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-3 items-start text-sm">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-accent flex-shrink-0">
                  <Check size={12} />
                </span>
                <span className="text-white/85">{d}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="bg-panel border border-line rounded-2xl p-8"
        >
          <h3 className="font-display text-xl">Tech & tools</h3>
          <div className="mt-5 flex flex-wrap gap-2">
            {service.techStack.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1.5 rounded-full border border-line bg-bg text-white/85 hover:border-accent hover:text-accent transition-colors"
              >
                {t}
              </span>
            ))}
          </div>

          <h3 className="mt-8 font-display text-xl">Why work with me</h3>
          <ul className="mt-5 space-y-3 text-sm text-muted">
            <li className="flex gap-3 items-start">
              <Zap size={16} className="text-accent mt-0.5" />
              <span>Fast turnaround with weekly milestones — never radio silence.</span>
            </li>
            <li className="flex gap-3 items-start">
              <Zap size={16} className="text-accent mt-0.5" />
              <span>Production-grade code & design — no throwaway prototypes.</span>
            </li>
            <li className="flex gap-3 items-start">
              <Zap size={16} className="text-accent mt-0.5" />
              <span>1 month of free post-launch support on every project.</span>
            </li>
          </ul>
        </motion.div>
      </section>

      {/* Process */}
      <section className="mt-20">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="text-accent text-xs uppercase tracking-[0.25em]">
            Process
          </p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.1]">
            How we&apos;ll work together.
          </h2>
        </motion.div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {service.process.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative bg-panel border border-line rounded-2xl p-6"
            >
              <div className="absolute -top-3 left-6 w-9 h-9 rounded-full bg-accent text-black font-display font-bold flex items-center justify-center text-sm">
                0{i + 1}
              </div>
              <h3 className="mt-3 font-display text-lg">{step.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {service.faq.length > 0 && (
        <section className="mt-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-xs uppercase tracking-[0.25em]">
              FAQ
            </p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.1]">
              Common questions.
            </h2>
          </motion.div>

          <div className="mt-8 space-y-3 max-w-3xl">
            <FaqList items={service.faq} />
          </div>
        </section>
      )}

      {/* Related */}
      <section className="mt-20">
        <h2 className="font-display text-2xl md:text-3xl">Other services</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              className="group bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/60 transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={o.banner}
                  alt={o.title}
                  fill
                  sizes="(max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <h3 className="font-display text-base leading-snug">{o.title}</h3>
                <ArrowUpRight
                  size={16}
                  className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0"
                />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}

function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div
            key={f.q}
            className="bg-panel border border-line rounded-2xl overflow-hidden"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-medium">{f.q}</span>
              <span
                className={`flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                  isOpen
                    ? "bg-accent text-black border-accent"
                    : "border-line text-muted"
                }`}
              >
                {isOpen ? <Minus size={16} /> : <Plus size={16} />}
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-muted leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </>
  );
}
