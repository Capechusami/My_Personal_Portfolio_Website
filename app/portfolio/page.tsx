"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import PageHeader from "@/components/PageHeader";

const projects = [
  {
    id: "lumen-bank",
    title: "Lumen — Modern Banking",
    tags: ["Web App", "Fintech"],
    year: "2025",
    img: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1200&auto=format&fit=crop",
    category: "Web",
  },
  {
    id: "northwave-brand",
    title: "Northwave — Brand Identity",
    tags: ["Branding", "Logo"],
    year: "2024",
    img: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop",
    category: "Branding",
  },
  {
    id: "mira-mobile",
    title: "Mira — Wellness App",
    tags: ["Mobile", "iOS"],
    year: "2024",
    img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop",
    category: "Mobile",
  },
  {
    id: "atlas-saas",
    title: "Atlas — SaaS Dashboard",
    tags: ["Dashboard", "SaaS"],
    year: "2023",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop",
    category: "Web",
  },
  {
    id: "fold-studio",
    title: "Fold — Creative Studio",
    tags: ["Webflow", "Site"],
    year: "2023",
    img: "https://images.unsplash.com/photo-1561070791-2526d30994b8?q=80&w=1200&auto=format&fit=crop",
    category: "Web",
  },
  {
    id: "halo-dtc",
    title: "Halo — DTC E-commerce",
    tags: ["Shopify", "Brand"],
    year: "2022",
    img: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?q=80&w=1200&auto=format&fit=crop",
    category: "Branding",
  },
];

const filters = ["All", "Web", "Mobile", "Branding"];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="Portfolio"
        title={
          <>
            Selected <span className="highlight-pill">work</span>{" "}
            from recent years.
          </>
        }
        description="A small selection of projects across product design, branding, and fullstack engineering."
      />

      <div className="mt-10 flex items-center gap-2 flex-wrap">
        {filters.map((f) => (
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
        {list.map((p, i) => (
          <motion.article
            key={p.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="group relative rounded-2xl overflow-hidden border border-line bg-panel"
          >
            <Link href={`/portfolio/${p.id}`} className="block">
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
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] uppercase tracking-wider px-2 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ArrowUpRight size={16} />
                </div>
              </div>
              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg">{p.title}</h3>
                  <div className="text-xs text-muted mt-1">{p.year}</div>
                </div>
                <ArrowUpRight
                  size={18}
                  className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all"
                />
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}
