"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Star,
  Clock,
  Quote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import ProfileCard from "@/components/ProfileCard";
import AwardBadge from "@/components/AwardBadge";
import Ribbon from "@/components/Ribbon";
import Counter from "@/components/Counter";
import CursorFollower from "@/components/CursorFollower";
import { services } from "@/lib/services";
import { blogs } from "@/lib/blogs";
import { portfolio } from "@/lib/portfolio";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

/* ---------------- Data ---------------- */

const stats = [
  { n: 2, s: "+", l: "Years of Experience", pad: 2 },
  { n: 10, s: "+", l: "Projects Completed" },
  { n: 15, s: "+", l: "Satisfied Clients" },
];


const testimonials = [
  {
    quote:
      "Samuel delivered an amazing website—fast, responsive, and beautifully designed. His design eye and full-stack knowledge made the whole process smooth and efficient. I'll definitely work with him again.",
    name: "Bethelem Abera",
    role: "CEO",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    quote:
      "Working with Samuel was an absolute pleasure. He rebuilt our website from the ground up with clean code, beautiful design, and outstanding performance. The site is now faster, fully responsive, and ranks better on search engines.",
    name: "Ermiyase Weldeyohanes",
    role: "IT Manager",
    avatar: "https://i.pravatar.cc/120?img=12",
  },
  {
    quote:
      "Samuel perfectly combines design and development. He transformed our old website into a modern, user-friendly experience that works flawlessly on all devices. His UI/UX decisions were spot-on, and the final result exceeded our expectations.",
    name: "Eliyas Alemu",
    role: "Product Manager",
    avatar: "https://i.pravatar.cc/120?img=33",
  },
];

const UPWORK_URL = "https://www.upwork.com/freelancers/~01fc38a8fe4cea92fd";

/* ---------------- Page ---------------- */

export default function HomePage() {
  return (
    <div className="max-w-[1320px] mx-auto space-y-32 px-4 sm:px-6 lg:px-8">
      <CursorFollower />
      <Hero />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <SkillsSection />
      <TestimonialsSection />
      <BlogSection />
    </div>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-8 lg:gap-12 pt-4 items-stretch">
      <div className="flex">
        <ProfileCard />
      </div>

      <div className="relative flex flex-col py-2 lg:py-3">
        {/* Mini profile chip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span className="relative w-10 h-10 rounded-full overflow-hidden border border-line">
            <Image
              src="/profile.jpg"
              alt="Samuel Tesfachew"
              fill
              sizes="40px"
              className="object-cover grayscale"
            />
          </span>
          <div className="text-sm leading-tight">
            <div className="font-medium">Samuel Tesfachew</div>
            <div className="text-muted text-xs">
              Product Designer · Design Engineer
            </div>
          </div>
        </motion.div>

        {/* Headline */}
        <div className="mt-6 lg:mt-5">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-medium tracking-tight text-balance text-[34px] sm:text-[40px] lg:text-5xl xl:text-[54px] leading-[1.05] lg:max-w-[80%]"
          >
            Designing <span className="highlight-pill">crafted</span>{" "}
            interfaces &amp; building{" "}
            <span className="highlight-pill">fast</span> websites that convert.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-5 text-muted max-w-xl text-sm md:text-base leading-relaxed"
          >
            I&apos;m Samuel — a UI/UX designer who writes production code. I
            shape intuitive experiences in Figma, then build them pixel-perfect
            with React and Next.js, taking products from first sketch to live
            launch with no hand-off gaps.
          </motion.p>
        </div>

        <div className="relative mt-6">
          <div className="relative h-[110px] w-full pointer-events-none">
            <div className="absolute inset-0 flex items-center justify-center lg:justify-end">
              <div className="relative w-full max-w-[360px] lg:w-[80%] lg:max-w-[520px]">
                <Ribbon />
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    duration: 0.8,
                    delay: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute right-[8%] lg:right-[10%] top-[5%] lg:top-[10%] animate-floaty"
                >
                  <AwardBadge size={88} />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-7 lg:mt-6 relative z-10">
          <StatsRow />
        </div>
      </div>
    </section>
  );
}

function StatsRow() {
  return (
    <motion.div
      {...fadeUp}
      transition={{ duration: 0.6 }}
      className="grid grid-cols-3 gap-4 sm:gap-6"
    >
      {stats.map((s) => (
        <div
          key={s.l}
          className="spotlight bg-panel border border-line rounded-2xl p-4 sm:p-5 hover:border-accent/50 transition-colors"
        >
          <div className="font-display text-3xl sm:text-4xl font-medium">
            <Counter to={s.n} suffix={s.s} pad={s.pad ?? 0} />
          </div>
          <div className="text-xs text-muted mt-1">{s.l}</div>
        </div>
      ))}
    </motion.div>
  );
}

/* ---------------- About ---------------- */

function AboutSection() {
  return (
    <section id="about" className="grid lg:grid-cols-2 gap-16 items-start">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">
          About me
        </p>
        <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.25] text-balance">
          A product designer who{" "}
          <span className="highlight-pill">designs</span>, codes &amp;{" "}
          <span className="highlight-pill">ships</span>.
        </h2>

        <div className="mt-8">
          <StatsRow />
        </div>
      </motion.div>

      <motion.div
        {...fadeUp}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="space-y-5 text-muted leading-relaxed text-base"
      >
        <p>
          Most products lose something between the mockup and the browser. I
          close that gap. I research the problem, shape the experience in{" "}
          <span className="text-white">Figma</span>, then engineer it myself
          with <span className="text-white">React, Next.js</span> and{" "}
          <span className="text-white">NestJS</span>, so every detail I design
          is the detail your users get.
        </p>
        <p>
          From brand identity to the final deploy, I own the craft end-to-end:
          interfaces that feel effortless, code that performs, and products
          built to grow with your business.
        </p>

        <div className="grid grid-cols-3 gap-3 pt-2">
          {[
            { k: "01", t: "Design", d: "Research, UX & UI" },
            { k: "02", t: "Code", d: "Front to back" },
            { k: "03", t: "Ship", d: "Launch & iterate" },
          ].map((s) => (
            <div
              key={s.t}
              className="spotlight group rounded-2xl border border-line bg-panel p-4 hover:border-accent/50 transition-colors"
            >
              <div className="text-[10px] tracking-[0.2em] text-accent">{s.k}</div>
              <div className="mt-2 font-display text-lg text-white">{s.t}</div>
              <div className="text-xs text-muted mt-0.5">{s.d}</div>
            </div>
          ))}
        </div>
        <Link
          href="/about"
          className="group inline-flex items-center gap-2 mt-2 text-accent"
        >
          More About Me
          <ArrowUpRight
            size={16}
            className="group-hover:rotate-45 transition-transform"
          />
        </Link>
      </motion.div>
    </section>
  );
}

/* ---------------- Services ---------------- */

function ServicesSection() {
  const featured = services.slice(0, 6);
  return (
    <section id="services">
      <SectionHeader
        eyebrow="Services I Provide"
        title={
          <>
            From <span className="highlight-pill">brand</span> to product —
            designed &amp; built end-to-end
          </>
        }
        rightCta={{ href: "/services", label: "View All Services" }}
      />

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((s, i) => (
          <motion.article
            key={s.slug}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="spotlight group bg-panel border border-line rounded-2xl overflow-hidden hover:border-accent/60 transition-colors flex flex-col"
          >
            <Link
              href={`/services/${s.slug}`}
              className="relative block aspect-[16/10] overflow-hidden"
            >
              <Image
                src={s.banner}
                alt={s.title}
                fill
                quality={90}
                sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-panel via-panel/40 to-transparent" />
              <div className="absolute top-3 left-3 w-11 h-11 rounded-xl bg-black/50 backdrop-blur border border-white/10 flex items-center justify-center text-accent">
                {<s.icon size={20} />}
              </div>
              <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                <ArrowUpRight size={16} />
              </div>
            </Link>
            <div className="p-6 flex-1 flex flex-col">
              <h3 className="font-display text-lg leading-snug">
                {s.title}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed line-clamp-2">
                {s.short}
              </p>
              <div className="flex-1 min-h-5" />
              <div className="pt-5 border-t border-line space-y-2 text-xs text-muted">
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
    </section>
  );
}

/* ---------------- Portfolio ---------------- */

function PortfolioSection() {
  const [filter, setFilter] = useState<"All" | "Web Development" | "UI/UX Design">("All");
  const list = (filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter)).slice(0, 5);

  return (
    <section id="portfolio">
      <SectionHeader
        eyebrow="Explore My Work"
        title={
          <>
            Portfolio of <span className="highlight-pill">Success</span>
          </>
        }
        rightCta={{ href: "/portfolio", label: "View All Portfolio" }}
      />

      <div className="mt-8 flex items-center gap-2 flex-wrap">
        {(["All", "Web Development", "UI/UX Design"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`text-sm px-4 py-2 rounded-full border transition-all ${
              filter === f
                ? "bg-accent text-black border-accent"
                : "border-line text-white/80 hover:border-white/30"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-8 grid sm:grid-cols-2 gap-5">
        {list.map((p, i) => {
          const featured = i === 0;
          const linkProps = p.external
            ? { href: p.href, target: "_blank", rel: "noopener noreferrer" }
            : { href: p.href };
          return (
            <motion.article
              key={p.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              data-cursor="view"
              className={`spotlight group rounded-2xl overflow-hidden border border-line bg-panel hover:border-accent/50 transition-colors ${
                featured ? "sm:col-span-2" : ""
              }`}
            >
              <Link {...linkProps} className="block">
                {/* Native ~2.13:1 ratio of the project covers — shown uncropped, in full resolution */}
                <div className="relative aspect-[32/15] overflow-hidden bg-black">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    quality={95}
                    priority={featured}
                    sizes={featured ? "(max-width:1400px) 100vw, 1320px" : "(max-width:640px) 100vw, 660px"}
                    className="object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 p-5">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-accent">
                      {p.category}
                    </span>
                    <h3
                      className={`mt-1.5 font-display leading-snug ${
                        featured ? "text-xl md:text-2xl" : "text-lg"
                      }`}
                    >
                      {p.title}
                    </h3>
                  </div>
                  <span className="flex-shrink-0 w-10 h-10 rounded-full border border-line flex items-center justify-center text-muted group-hover:bg-accent group-hover:text-black group-hover:border-accent transition-all">
                    <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

type SkillItem = { name: string; slug: string; color: string; level: number; iconUrl?: string };
type SkillGroupFull = { category: string; items: SkillItem[] };

// Devicon CDN — used for icons missing or removed from simpleicons (CSS, VS Code, etc.)
const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

const skillGroupsFull: SkillGroupFull[] = [
  {
    category: "Frontend",
    items: [
      { name: "Next.js", slug: "nextdotjs", color: "#FFFFFF", level: 90, iconUrl: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
      { name: "React", slug: "react", color: "#61DAFB", level: 92, iconUrl: devicon("react") },
      { name: "TypeScript", slug: "typescript", color: "#3178C6", level: 85, iconUrl: devicon("typescript") },
      { name: "JavaScript", slug: "javascript", color: "#F7DF1E", level: 90, iconUrl: devicon("javascript") },
      { name: "Tailwind", slug: "tailwindcss", color: "#06B6D4", level: 92, iconUrl: devicon("tailwindcss") },
      { name: "Three.js", slug: "threedotjs", color: "#FFFFFF", level: 72, iconUrl: "https://cdn.simpleicons.org/threedotjs/FFFFFF" },
      { name: "GSAP", slug: "gsap", color: "#88CE02", level: 82, iconUrl: "https://cdn.simpleicons.org/gsap/88CE02" },
      { name: "HTML5", slug: "html5", color: "#E34F26", level: 95, iconUrl: devicon("html5") },
      { name: "CSS3", slug: "css3", color: "#1572B6", level: 92, iconUrl: devicon("css3") },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "NestJS", slug: "nestjs", color: "#E0234E", level: 82, iconUrl: devicon("nestjs") },
      { name: "Node.js", slug: "nodedotjs", color: "#339933", level: 85, iconUrl: devicon("nodejs") },
      { name: "Express", slug: "express", color: "#FFFFFF", level: 82, iconUrl: "https://cdn.simpleicons.org/express/FFFFFF" },
      { name: "FastAPI", slug: "fastapi", color: "#009688", level: 72, iconUrl: devicon("fastapi") },
      { name: "PHP", slug: "php", color: "#777BB4", level: 78, iconUrl: devicon("php") },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "PostgreSQL", slug: "postgresql", color: "#4169E1", level: 80, iconUrl: devicon("postgresql") },
      { name: "MongoDB", slug: "mongodb", color: "#47A248", level: 82, iconUrl: devicon("mongodb") },
      { name: "MySQL", slug: "mysql", color: "#5BA4D8", level: 80, iconUrl: "https://cdn.simpleicons.org/mysql/5BA4D8" },
      { name: "MariaDB", slug: "mariadb", color: "#E7A27F", level: 75, iconUrl: "https://cdn.simpleicons.org/mariadb/E7A27F" },
      { name: "Supabase", slug: "supabase", color: "#3ECF8E", level: 74, iconUrl: devicon("supabase") },
    ],
  },
  {
    category: "Design",
    items: [
      { name: "Figma", slug: "figma", color: "#F24E1E", level: 95, iconUrl: devicon("figma") },
      { name: "Illustrator", slug: "adobeillustrator", color: "#FF9A00", level: 85, iconUrl: devicon("illustrator") },
      { name: "Photoshop", slug: "adobephotoshop", color: "#31A8FF", level: 85, iconUrl: devicon("photoshop") },
      { name: "Framer", slug: "framer", color: "#0099FF", level: 80, iconUrl: "https://cdn.simpleicons.org/framer/FFFFFF" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Git", slug: "git", color: "#F05032", level: 85, iconUrl: devicon("git") },
      { name: "GitHub", slug: "github", color: "#FFFFFF", level: 88, iconUrl: "https://cdn.simpleicons.org/github/FFFFFF" },
      { name: "Postman", slug: "postman", color: "#FF6C37", level: 80 },
      { name: "VS Code", slug: "visualstudiocode", color: "#007ACC", level: 90, iconUrl: devicon("vscode") },
    ],
  },
];

function SkillRing({ level, color, size = 96 }: { level: number; color: string; size?: number }) {
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = (level / 100) * circ;
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      initial={{ opacity: 0, scale: 0.7 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="absolute inset-0"
    >
      <circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none" stroke="#1e2920" strokeWidth={4}
      />
      <motion.circle
        cx={size / 2} cy={size / 2} r={r}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={`${circ}`}
        initial={{ strokeDashoffset: circ }}
        whileInView={{ strokeDashoffset: circ - dash }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        style={{ transform: `rotate(-90deg)`, transformOrigin: "center" }}
      />
    </motion.svg>
  );
}

function SkillsSection() {
  return (
    <section id="skills">
      <SectionHeader
        eyebrow="My Skills"
        title={
          <>
            Tools &amp; technologies I work with{" "}
            <span className="highlight-pill">daily</span>.
          </>
        }
      />
      <p className="mt-5 text-muted max-w-2xl text-base leading-relaxed">
        One stack from pixel to production — design, frontend, backend and
        data — chosen for craft, speed and scale.
      </p>

      <div className="mt-12 space-y-12">
        {skillGroupsFull.map((g, gi) => (
          <motion.div
            key={g.category}
            {...fadeUp}
            transition={{ duration: 0.5, delay: gi * 0.05 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px bg-accent" />
              <h3 className="text-sm uppercase tracking-[0.25em] text-white/90">
                {g.category}
              </h3>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-9 gap-4">
              {g.items.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  whileHover={{ y: -4, scale: 1.04 }}
                  className="spotlight group flex flex-col items-center gap-3 bg-panel border border-line rounded-2xl p-4 pt-5 hover:border-accent/60 transition-colors"
                >
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <SkillRing level={t.level} color={t.color} size={96} />
                    <img
                      src={t.iconUrl ?? `https://cdn.simpleicons.org/${t.slug}/${t.color.replace('#','')}`}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="relative z-10 opacity-95 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300"
                      loading="lazy"
                      onError={(e) => {
                        const img = e.target as HTMLImageElement;
                        if (!img.dataset.fallback) {
                          img.dataset.fallback = "1";
                          img.src = `https://cdn.simpleicons.org/${t.slug}/ffffff`;
                        }
                      }}
                    />
                  </div>
                  <div className="text-xs text-center font-medium text-white/85 group-hover:text-accent transition-colors leading-tight">
                    {t.name}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */

function TestimonialsSection() {
  const [i, setI] = useState(0);
  const total = testimonials.length;

  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % total), 6000);
    return () => clearInterval(id);
  }, [total]);

  const t = testimonials[i];

  return (
    <section id="testimonials">
      <SectionHeader
        eyebrow="Testimonials"
        title={
          <>
            Customer Success Stories &amp;{" "}
            <span className="highlight-pill">Reviews</span>
          </>
        }
      />

      <div className="mt-10 relative bg-panel border border-line rounded-3xl p-8 md:p-12 overflow-hidden">
        <Quote
          size={120}
          className="absolute -top-6 -left-4 text-accent/10"
          strokeWidth={1}
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45 }}
            className="relative"
          >
            <div className="flex items-center gap-1 text-accent">
              {Array.from({ length: 5 }).map((_, k) => (
                <Star key={k} size={16} fill="currentColor" />
              ))}
            </div>
            <p className="mt-5 text-lg md:text-2xl leading-relaxed text-balance">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-8 flex items-center gap-4">
              <span className="relative w-12 h-12 rounded-full overflow-hidden border border-line">
                <Image src={t.avatar} alt={t.name} fill sizes="48px" className="object-cover" />
              </span>
              <div>
                <div className="font-medium">{t.name}</div>
                <div className="text-xs text-muted">{t.role}</div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            {testimonials.map((_, k) => (
              <button
                key={k}
                aria-label={`go to slide ${k + 1}`}
                onClick={() => setI(k)}
                className={`h-1.5 rounded-full transition-all ${
                  k === i ? "w-8 bg-accent" : "w-3 bg-line"
                }`}
              />
            ))}
            <span className="ml-3 text-xs text-muted">
              slide {i + 1} of {total}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setI((p) => (p - 1 + total) % total)}
              aria-label="previous"
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => setI((p) => (p + 1) % total)}
              aria-label="next"
              className="w-10 h-10 rounded-full border border-line flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Blog ---------------- */

function BlogSection() {
  return (
    <section id="blog">
      <SectionHeader
        eyebrow="Our Blogs"
        title={
          <>
            Web Development{" "}
            <span className="highlight-pill">Tips</span> &amp; Best Practices
          </>
        }
        rightCta={{ href: "/blogs", label: "View All Blogs" }}
      />

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {blogs.map((b, i) => (
          <motion.article
            key={b.slug}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group bg-panel border border-line rounded-2xl overflow-hidden"
          >
            <Link href={`/blogs/${b.slug}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={b.cover}
                  alt={b.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="p-5">
                <div className="text-xs text-muted">{b.date}</div>
                <h3 className="mt-2 font-display text-lg leading-snug">
                  {b.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-accent">
                  Read more
                  <ArrowUpRight
                    size={14}
                    className="group-hover:rotate-45 transition-transform"
                  />
                </span>
              </div>
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Section helper ---------------- */

function SectionHeader({
  eyebrow,
  title,
  rightCta,
}: {
  eyebrow: string;
  title: React.ReactNode;
  rightCta?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
      <div>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">
          {eyebrow}
        </p>
        <h2 className="mt-4 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.25] text-balance max-w-3xl">
          {title}
        </h2>
      </div>
      {rightCta && (
        <Link
          href={rightCta.href}
          className="group inline-flex items-center gap-2 self-start md:self-end px-4 py-2 rounded-full border border-line text-sm hover:border-accent hover:text-accent transition-colors"
        >
          {rightCta.label}
          <ArrowUpRight
            size={14}
            className="group-hover:rotate-45 transition-transform"
          />
        </Link>
      )}
    </div>
  );
}
