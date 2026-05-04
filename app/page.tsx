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
  Code2,
  PenTool,
  Layers,
} from "lucide-react";
import ProfileCard from "@/components/ProfileCard";
import AwardBadge from "@/components/AwardBadge";
import Ribbon from "@/components/Ribbon";
import Counter from "@/components/Counter";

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

const services = [
  {
    icon: Layers,
    title: "Custom WordPress Website Development",
    delivery: "7-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
  },
  {
    icon: Code2,
    title: "Full-Stack Web Application Development",
    delivery: "10-20 Days Delivery",
    rating: "4.9 (10+ Reviews)",
  },
  {
    icon: PenTool,
    title: "UI/UX Design for Websites and Apps",
    delivery: "7-14 Days Delivery",
    rating: "4.9 (10+ Reviews)",
  },
];

const portfolio = [
  {
    id: "astuecsf-lms",
    title: "ASTUECSF Learning Management System",
    category: "Web Development",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "restaurant-website",
    title: "Restaurant Website",
    category: "Web Development",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "car-selling-landing",
    title: "Modern Car Selling Website Landing Page UI Design",
    category: "UI/UX Design",
    img: "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "course-dashboard",
    title: "Online Course Dashboard UI Design",
    category: "UI/UX Design",
    img: "https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=1200&auto=format&fit=crop",
  },
];

const skills = [
  { name: "WordPress", level: 95 },
  { name: "Elementor", level: 97 },
  { name: "Figma", level: 85 },
  { name: "React", level: 89 },
  { name: "PHP", level: 75 },
];

const testimonials = [
  {
    quote:
      "Samuel delivered an amazing website—fast, responsive, and beautifully designed. His WordPress expertise and full-stack knowledge made the whole process smooth and efficient. I'll definitely work with him again.",
    name: "Bethelem Abera",
    role: "CEO",
    avatar: "https://i.pravatar.cc/120?img=47",
  },
  {
    quote:
      "Working with Samuel was an absolute pleasure. He rebuilt our website from the ground up with clean code, beautiful design, and outstanding performance. The site is now faster, fully responsive, and ranks better on search engines. His attention to detail and problem-solving skills are exceptional.",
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

const blogs = [
  {
    id: "seo-modern-web-development",
    title: "The Importance of SEO in Modern Web Development",
    date: "November 27, 2025",
    img: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "modern-web-design-brand-awareness",
    title: "The Impact of Modern Web Design on Brand Awareness",
    date: "November 27, 2025",
    img: "https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: "website-business-growth",
    title: "How a Website Can Transform Your Business Growth",
    date: "November 27, 2025",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
  },
];

/* ---------------- Page ---------------- */

export default function HomePage() {
  return (
    <div className="max-w-[1320px] mx-auto space-y-28">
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
    <section className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6 lg:gap-10">
      <ProfileCard />

      <div className="relative flex flex-col justify-between min-h-[600px] lg:min-h-[680px] py-2 lg:py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span className="relative w-10 h-10 rounded-full overflow-hidden border border-line">
            <Image
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
              alt="Samuel"
              fill
              sizes="40px"
              className="object-cover grayscale"
            />
          </span>
          <div className="text-sm leading-tight">
            <div className="font-medium">Samuel</div>
            <div className="text-muted text-xs">
              Full-Stack & WordPress Developer
            </div>
          </div>
        </motion.div>

        <div className="relative mt-8 lg:mt-6">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-medium tracking-tight text-balance text-[40px] sm:text-5xl lg:text-[64px] xl:text-[72px] leading-[1.05]"
          >
            Building <span className="highlight-pill">modern</span> websites{" "}
            <br className="hidden sm:block" />
            that <span className="highlight-pill">perform</span> &amp; convert.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-6 text-muted max-w-xl text-base"
          >
            I&apos;m Samuel — I design responsive interfaces, develop fast-loading
            full-stack solutions, and apply SEO best practices to boost
            visibility for ambitious brands.
          </motion.p>

          <div className="relative mt-6 lg:mt-2 lg:absolute lg:right-0 lg:bottom-[-30px] lg:w-[52%] pointer-events-none">
            <div className="relative">
              <Ribbon />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute right-[18%] top-[10%] animate-floaty"
              >
                <AwardBadge size={160} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* hero stats */}
        <div className="mt-12 lg:mt-auto pt-10 relative z-10">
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
          className="bg-panel border border-line rounded-2xl p-4 sm:p-5 hover:border-accent/50 transition-colors"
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
    <section id="about" className="grid lg:grid-cols-2 gap-12 items-start">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">
          About me
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-balance">
          Building Modern Websites That{" "}
          <span className="highlight-pill">Perform</span>: Meet Your Full-Stack
          &amp; WordPress Developer
        </h2>

        <div className="mt-8">
          <StatsRow />
        </div>
      </motion.div>

      <motion.div
        {...fadeUp}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="space-y-5 text-muted leading-relaxed"
      >
        <p>
          I am a dedicated <span className="text-white">Full-Stack Developer</span>,
          WordPress expert, and UI/UX designer with years of hands-on experience
          building modern, responsive, and high-performing websites. I&apos;ve
          spent countless hours mastering the technologies, frameworks, and
          design principles that power today&apos;s digital experiences,
          helping businesses build strong and professional online identities.
          My work focuses on clean code, thoughtful design, and SEO-optimized
          structures that deliver real results.
        </p>
        <p>
          By blending development expertise with user-centered design, I create
          digital solutions that go far beyond traditional websites. Every
          project I build is crafted with speed, usability, accessibility, and
          long-term scalability in mind. My passion for seamless web
          experiences is matched by my commitment to ongoing support — ensuring
          every website stays optimized, secure, and ready to grow.
        </p>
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
  return (
    <section id="services">
      <SectionHeader
        eyebrow="Services I Provide"
        title={
          <>
            Boost Your Business with{" "}
            <span className="highlight-pill">Expert</span> Web Development
          </>
        }
        rightCta={{ href: "/services", label: "View All Services" }}
      />

      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {services.map((s, i) => (
          <motion.article
            key={s.title}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group bg-panel border border-line rounded-2xl p-6 hover:border-accent/60 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-black transition-colors">
                <s.icon size={20} />
              </div>
              <ArrowUpRight
                size={18}
                className="text-muted group-hover:text-accent group-hover:rotate-45 transition-all"
              />
            </div>
            <h3 className="mt-5 font-display text-lg leading-snug min-h-[3.5rem]">
              {s.title}
            </h3>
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
              href="/services"
              className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent group/link"
            >
              See Details
              <ArrowUpRight
                size={14}
                className="group-hover/link:rotate-45 transition-transform"
              />
            </Link>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Portfolio ---------------- */

function PortfolioSection() {
  const [filter, setFilter] = useState<"All" | "Web Development" | "UI/UX Design">("All");
  const list = filter === "All" ? portfolio : portfolio.filter((p) => p.category === filter);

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
        {list.map((p, i) => (
          <motion.article
            key={p.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.06 }}
            whileHover={{ y: -4 }}
            className="group relative rounded-2xl overflow-hidden border border-line bg-panel"
          >
            <Link href={`/portfolio/${p.id}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={p.img}
                  alt={p.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur border border-white/10 text-accent">
                  {p.category}
                </span>
                <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-accent text-black flex items-center justify-center opacity-0 -translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  <ArrowUpRight size={16} />
                </div>
                <h3 className="absolute left-5 right-5 bottom-4 font-display text-xl leading-snug">
                  {p.title}
                </h3>
              </div>
            </Link>
          </motion.article>
        ))}
      </motion.div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

function SkillsSection() {
  return (
    <section id="skills" className="grid lg:grid-cols-[1fr_1.4fr] gap-12 items-start">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">
          My Skills
        </p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-balance">
          Tools &amp; technologies I work with{" "}
          <span className="highlight-pill">daily</span>.
        </h2>
        <p className="mt-5 text-muted">
          A balanced stack across design, frontend, backend, and CMS — chosen
          for speed, scalability, and developer experience.
        </p>
      </motion.div>

      <div className="space-y-5">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.07 }}
          >
            <div className="flex justify-between text-sm mb-2">
              <span className="font-medium">{s.name}</span>
              <span className="text-muted">
                <Counter to={s.level} suffix="%" />
              </span>
            </div>
            <div className="h-2 rounded-full bg-line overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${s.level}%` }}
                viewport={{ once: true }}
                transition={{
                  duration: 1.2,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full bg-gradient-to-r from-accent to-accent-soft"
                style={{
                  background:
                    "linear-gradient(90deg, #36F082 0%, #22E06A 100%)",
                }}
              />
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
            key={b.id}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="group bg-panel border border-line rounded-2xl overflow-hidden"
          >
            <Link href={`/blogs/${b.id}`}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={b.img}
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
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-balance max-w-3xl">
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
