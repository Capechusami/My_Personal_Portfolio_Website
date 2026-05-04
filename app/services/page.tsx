"use client";

import { motion } from "framer-motion";
import { Code2, PenTool, Layers, Rocket, Sparkles, Smartphone, ArrowUpRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";

const services = [
  {
    icon: PenTool,
    title: "UI / UX Design",
    desc: "End-to-end product design — wireframes, prototypes, design systems built for clarity and scale.",
    bullets: ["User research", "Wireframing", "Hi-fi prototypes"],
  },
  {
    icon: Code2,
    title: "Fullstack Development",
    desc: "Production-ready web apps with Next.js, Node.js, and modern infra. Clean code, fast ship cycles.",
    bullets: ["Next.js / React", "Node / Postgres", "Cloud deployment"],
  },
  {
    icon: Layers,
    title: "Webflow & No-Code",
    desc: "Pixel-perfect marketing sites on Webflow & Framer with custom CMS and rich interactions.",
    bullets: ["Webflow CMS", "Framer interactions", "SEO ready"],
  },
  {
    icon: Sparkles,
    title: "Brand Identity",
    desc: "Logos, type systems and brand guidelines that make startups look like the category leader.",
    bullets: ["Logo design", "Type & color", "Guidelines"],
  },
  {
    icon: Smartphone,
    title: "Mobile App Design",
    desc: "iOS & Android product flows that feel native — refined motion, accessible patterns, polish.",
    bullets: ["iOS / Android", "Motion specs", "Design tokens"],
  },
  {
    icon: Rocket,
    title: "MVP in 30 Days",
    desc: "From idea to shipped — design + build sprint focused on real users, real feedback, real revenue.",
    bullets: ["Sprint planning", "Build & ship", "Iterate"],
  },
];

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
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="group relative bg-panel border border-line rounded-2xl p-6 hover:border-accent/60 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-colors">
                <s.icon size={20} />
              </div>
              <ArrowUpRight
                size={18}
                className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all"
              />
            </div>
            <h3 className="mt-5 font-display text-xl">{s.title}</h3>
            <p className="mt-2 text-sm text-muted leading-relaxed">{s.desc}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {s.bullets.map((b) => (
                <li
                  key={b}
                  className="text-[11px] px-2.5 py-1 rounded-full border border-line text-white/80"
                >
                  {b}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-12 bg-panel border border-line rounded-2xl p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
      >
        <div>
          <h3 className="font-display text-2xl">Ready to start?</h3>
          <p className="text-muted text-sm mt-1">
            Tell me about your project — I&apos;ll get back within 24 hours.
          </p>
        </div>
        <a
          href="/contact"
          className="group inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-4 py-2 rounded-full hover:shadow-glow transition-shadow"
        >
          <span className="w-7 h-7 rounded-full bg-black text-accent flex items-center justify-center group-hover:rotate-45 transition-transform">
            <ArrowUpRight size={15} />
          </span>
          Start a project
        </a>
      </motion.div>
    </section>
  );
}
