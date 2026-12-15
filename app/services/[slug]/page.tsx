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
  Plus,
  Minus,
  Target,
  Layers,
  ShieldCheck,
  MessageSquare,
  type LucideIcon,
} from "lucide-react";
import { getServiceBySlug, services } from "@/lib/services";
import { portfolio } from "@/lib/portfolio";

const commitments = [
  "Fixed scope & timeline agreed upfront",
  "You own 100% of the files and code",
  "Replies within 24 hours",
];

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

/** Writes the pointer position onto a `.spotlight` card so its glow follows the mouse. */
function trackSpot(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const promises: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Layers,
    title: "Designer + engineer in one",
    desc: "The person who designs your product also builds it — nothing is lost in hand-off.",
  },
  {
    icon: MessageSquare,
    title: "Clear, weekly communication",
    desc: "Milestones, previews and progress updates every week. Never radio silence.",
  },
  {
    icon: Target,
    title: "Built around outcomes",
    desc: "Every decision ties back to your users and business goals — not trends.",
  },
  {
    icon: ShieldCheck,
    title: "Support after launch",
    desc: "One month of post-launch support to fix, tweak and help you grow.",
  },
];

export default function ServiceDetailPage() {
  const params = useParams<{ slug: string }>();
  const service = getServiceBySlug(params.slug);
  if (!service) return notFound();

  const Icon = service.icon;
  const index = services.findIndex((s) => s.slug === service.slug);
  const others = [1, 2, 3].map((n) => services[(index + n) % services.length]);
  const work = service.related
    .map((id) => portfolio.find((p) => p.id === id))
    .filter((p): p is (typeof portfolio)[number] => Boolean(p));

  return (
    <article className="max-w-[1320px] mx-auto pb-20">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 hover:text-accent transition-colors"
        >
          <ArrowLeft size={14} /> Services
        </Link>
        <span className="text-line">/</span>
        <span className="text-white/80 truncate">{service.title}</span>
      </nav>

      {/* ---------- Hero ---------- */}
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-6 rounded-3xl overflow-hidden border border-line min-h-[520px] lg:min-h-[560px] flex"
      >
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={service.banner}
            alt={service.title}
            fill
            priority
            quality={90}
            sizes="(max-width:1400px) 100vw, 1320px"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/75 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        <div className="relative w-full grid lg:grid-cols-[1fr_360px] gap-8 items-end p-6 sm:p-10 lg:p-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/40 backdrop-blur px-3 py-1.5 text-xs text-accent">
              <Icon size={14} /> Service
            </span>
            <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.05] text-balance">
              {service.title}
            </h1>
            <p className="mt-5 text-lg sm:text-xl text-white/85 text-balance">
              {service.tagline}
            </p>
            <p className="mt-3 text-muted leading-relaxed max-w-xl">{service.short}</p>
          </div>

          {/* Booking panel */}
          <div className="glass rounded-2xl border border-white/10 p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                  <Clock size={15} />
                </span>
                <span className="text-muted">Timeline</span>
                <span className="ml-auto font-medium text-right">{service.delivery}</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                  <Star size={15} fill="currentColor" />
                </span>
                <span className="text-muted">Rating</span>
                <span className="ml-auto font-medium">{service.rating}</span>
              </li>
            </ul>
            <Link
              href="/contact"
              className="group mt-6 flex items-center justify-center gap-2 bg-accent text-black font-medium py-3 rounded-full hover:shadow-glow transition-shadow"
            >
              Start this project
              <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
            </Link>
            <Link
              href={work.length ? "#work" : "/portfolio"}
              className="mt-3 flex items-center justify-center gap-2 py-3 rounded-full border border-white/15 text-sm hover:border-accent hover:text-accent transition-colors"
            >
              See related work
            </Link>
            <ul className="mt-5 pt-5 border-t border-white/10 space-y-2.5">
              {commitments.map((c) => (
                <li key={c} className="flex items-center gap-2.5 text-xs text-white/75">
                  <Check size={13} className="text-accent flex-shrink-0" strokeWidth={3} />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </motion.header>

      {/* ---------- Outcomes strip ---------- */}
      <motion.section
        {...reveal}
        transition={{ duration: 0.6 }}
        className="mt-6 grid grid-cols-1 sm:grid-cols-3 rounded-2xl border border-line bg-panel divide-y sm:divide-y-0 sm:divide-x divide-line overflow-hidden"
      >
        {service.outcomes.map((o) => (
          <div key={o.label} className="p-6 sm:p-8">
            <div className="font-display text-3xl sm:text-4xl text-accent">{o.value}</div>
            <div className="mt-1 text-sm text-muted">{o.label}</div>
          </div>
        ))}
      </motion.section>

      {/* ---------- Overview + Ideal for ---------- */}
      <section className="mt-24 grid lg:grid-cols-[1.3fr_1fr] gap-10 lg:gap-16 items-start">
        <motion.div {...reveal} transition={{ duration: 0.6 }}>
          <p className="text-accent text-xs uppercase tracking-[0.25em]">Overview</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15] text-balance">
            What this service <span className="highlight-pill">delivers</span>.
          </h2>
          <div className="mt-6 rounded-2xl border-l-2 border-accent bg-accent/[0.04] pl-5 pr-4 py-4">
            <div className="text-[11px] uppercase tracking-[0.2em] text-accent">The challenge</div>
            <p className="mt-2 text-white/85 leading-relaxed">{service.challenge}</p>
          </div>
          <div className="mt-6 space-y-4 text-muted leading-relaxed text-base">
            {service.description.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </motion.div>

        <motion.div
          {...reveal}
          transition={{ duration: 0.6, delay: 0.1 }}
          onPointerMove={trackSpot}
          className="spotlight bg-panel border border-line rounded-2xl p-8 lg:sticky lg:top-8"
        >
          <h3 className="font-display text-xl">Who it&apos;s for</h3>
          <ul className="mt-5 space-y-4">
            {service.idealFor.map((d) => (
              <li key={d} className="flex gap-3 items-start text-sm">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-accent text-black flex items-center justify-center flex-shrink-0">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span className="text-white/85">{d}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 pt-6 border-t border-line">
            <div className="text-xs uppercase tracking-[0.2em] text-muted">Tools</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.techStack.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full border border-line bg-bg text-white/85 hover:border-accent hover:text-accent transition-colors"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ---------- Deliverables ---------- */}
      <section className="mt-24">
        <motion.div {...reveal} transition={{ duration: 0.5 }}>
          <p className="text-accent text-xs uppercase tracking-[0.25em]">Deliverables</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15]">
            Everything that&apos;s included.
          </h2>
        </motion.div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.deliverables.map((d, i) => (
            <motion.div
              key={d}
              {...reveal}
              transition={{ duration: 0.45, delay: i * 0.05 }}
              onPointerMove={trackSpot}
              className="spotlight group bg-panel border border-line rounded-2xl p-6 flex items-start gap-4 hover:border-accent/50 transition-colors"
            >
              <span className="font-display text-sm text-accent/80 pt-0.5">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-white/90 leading-snug">{d}</span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- Process timeline ---------- */}
      <section className="mt-24">
        <motion.div {...reveal} transition={{ duration: 0.5 }}>
          <p className="text-accent text-xs uppercase tracking-[0.25em]">Process</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15]">
            How we&apos;ll work together.
          </h2>
        </motion.div>

        <div className="relative mt-12">
          {/* connecting line */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:block absolute top-5 left-5 right-5 h-px origin-left bg-gradient-to-r from-accent via-accent/40 to-line"
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {service.process.map((step, i) => (
              <motion.div
                key={step.title}
                {...reveal}
                transition={{ duration: 0.5, delay: 0.15 + i * 0.12 }}
                className="relative"
              >
                <div className="relative z-10 w-10 h-10 rounded-full bg-accent text-black font-display font-bold flex items-center justify-center text-sm ring-8 ring-bg">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="mt-5 text-[11px] uppercase tracking-[0.2em] text-accent">{step.when}</div>
                <h3 className="mt-1.5 font-display text-xl">{step.title}</h3>
                <p className="mt-2 text-sm text-muted leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Selected work (proof) ---------- */}
      {work.length > 0 && (
        <section id="work" className="mt-24 scroll-mt-24">
          <motion.div {...reveal} transition={{ duration: 0.5 }}>
            <p className="text-accent text-xs uppercase tracking-[0.25em]">Selected work</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15]">
              Real projects, delivered.
            </h2>
          </motion.div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {work.map((p, i) => (
              <motion.a
                key={p.id}
                href={p.href}
                {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                {...reveal}
                transition={{ duration: 0.45, delay: i * 0.06 }}
                data-cursor="view"
                className="spotlight group block bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/50 transition-colors"
              >
                <div className="relative aspect-[32/15] overflow-hidden bg-black">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    quality={90}
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 440px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-5 flex items-center justify-between gap-3">
                  <h3 className="font-display text-base leading-snug">{p.title}</h3>
                  <ArrowUpRight
                    size={16}
                    className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all flex-shrink-0"
                  />
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      )}

      {/* ---------- Why work with me ---------- */}
      <section className="mt-24">
        <motion.div {...reveal} transition={{ duration: 0.5 }}>
          <p className="text-accent text-xs uppercase tracking-[0.25em]">Why me</p>
          <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15]">
            Why clients work with me.
          </h2>
        </motion.div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {promises.map((p, i) => (
            <motion.div
              key={p.title}
              {...reveal}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              onPointerMove={trackSpot}
              className="spotlight bg-panel border border-line rounded-2xl p-6 hover:border-accent/50 transition-colors"
            >
              <span className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent">
                <p.icon size={19} />
              </span>
              <h3 className="mt-5 font-display text-lg leading-snug">{p.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      {service.faq.length > 0 && (
        <section className="mt-24 grid lg:grid-cols-[1fr_1.6fr] gap-10">
          <motion.div {...reveal} transition={{ duration: 0.5 }}>
            <p className="text-accent text-xs uppercase tracking-[0.25em]">FAQ</p>
            <h2 className="mt-3 font-display text-3xl md:text-4xl tracking-tight leading-[1.15]">
              Common questions.
            </h2>
            <p className="mt-4 text-muted text-sm leading-relaxed max-w-sm">
              Something else on your mind?{" "}
              <Link href="/contact" className="text-accent hover:underline">
                Ask me directly
              </Link>{" "}
              — I reply within 24 hours.
            </p>
          </motion.div>
          <div className="space-y-3">
            <FaqList items={service.faq} />
          </div>
        </section>
      )}

      {/* ---------- CTA band ---------- */}
      <motion.section
        {...reveal}
        transition={{ duration: 0.6 }}
        className="relative mt-24 rounded-3xl overflow-hidden bg-accent text-black p-8 sm:p-12 flex flex-col md:flex-row md:items-center justify-between gap-8"
      >
        <div
          aria-hidden
          className="absolute -right-16 -top-16 w-72 h-72 rounded-full border-[40px] border-black/5"
        />
        <div className="relative max-w-xl">
          <h2 className="font-display text-3xl sm:text-4xl tracking-tight leading-[1.1]">
            Ready to bring your idea to life?
          </h2>
          <p className="mt-3 text-black/70">
            Tell me about your goals — you&apos;ll get a clear plan, timeline and quote within 24 hours.
          </p>
        </div>
        <Link
          href="/contact"
          className="group relative inline-flex items-center gap-3 self-start md:self-auto bg-black text-white font-medium pl-2 pr-6 py-2.5 rounded-full hover:scale-[1.03] transition-transform"
        >
          <span className="w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center group-hover:rotate-45 transition-transform">
            <ArrowUpRight size={16} />
          </span>
          Book a free call
        </Link>
      </motion.section>

      {/* ---------- Other services ---------- */}
      <section className="mt-24">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl md:text-3xl">Explore other services</h2>
          <Link
            href="/services"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors"
          >
            View all <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/services/${o.slug}`}
              onPointerMove={trackSpot}
              className="spotlight group bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/60 transition-colors"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={o.banner}
                  alt={o.title}
                  fill
                  quality={85}
                  sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/30 to-transparent" />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="font-display text-base leading-snug">{o.title}</h3>
                  <p className="mt-1 text-xs text-muted">{o.delivery}</p>
                </div>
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
            className={`bg-panel border rounded-2xl overflow-hidden transition-colors ${
              isOpen ? "border-accent/40" : "border-line"
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-medium">{f.q}</span>
              <span
                className={`flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                  isOpen ? "bg-accent text-black border-accent" : "border-line text-muted"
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
