"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  Plus,
  Minus,
  Download,
  CheckCircle2,
} from "lucide-react";
import Counter from "@/components/Counter";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

/* ---------------- Data ---------------- */

const personal = [
  ["Full Name", "Samuel Tesfachew"],
  ["Age", "22 Years"],
  ["Nationality", "Ethiopian"],
  ["Freelance", "Available", true],
  ["Address", "Addis Ababa"],
  ["Phone", "+251 926 836 442"],
  ["Email", "sami.bachiti@gmail.com"],
  ["Languages", "English, Amharic, Italian"],
] as const;

// Top skills shown as animated circular rings (same design as landing page,
// but laid out as a single horizontal grid emphasising the strongest stack).
const devicon = (name: string, variant = "original") =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-${variant}.svg`;

// Design tools first, then the build stack.
const skills = [
  { name: "Figma", level: 95, color: "#F24E1E", iconUrl: devicon("figma") },
  { name: "Framer", level: 80, color: "#0099FF", iconUrl: "https://cdn.simpleicons.org/framer/FFFFFF" },
  { name: "Illustrator", level: 85, color: "#FF9A00", iconUrl: devicon("illustrator") },
  { name: "Photoshop", level: 85, color: "#31A8FF", iconUrl: devicon("photoshop") },
  { name: "Next.js", level: 90, color: "#FFFFFF", iconUrl: "https://cdn.simpleicons.org/nextdotjs/FFFFFF" },
  { name: "React", level: 92, color: "#61DAFB", iconUrl: devicon("react") },
  { name: "Node.js", level: 85, color: "#339933", iconUrl: devicon("nodejs") },
  { name: "NestJS", level: 82, color: "#E0234E", iconUrl: devicon("nestjs") },
];

const experience = [
  {
    company: "Horan Technologies",
    role: "Product (UI/UX) Designer",
    period: "2026 · Addis Ababa · Remote / Hybrid",
    desc: "Joined as a UI/UX Design Intern and grew into a Product Designer role. Designing end-to-end product experiences in Figma, from user research, flows and wireframes to high-fidelity interfaces, interactive prototypes and developer-ready handoff, while helping shape a consistent, scalable design system.",
    cert: false,
    url: "",
  },
  {
    company: "Diligence Technologies",
    role: "Software Engineer (Intern)",
    period: "Jun — Sep 2026 · Hybrid",
    desc: "Worked across design and engineering on full-stack web products: translating Figma designs into responsive, production-ready interfaces, building features end-to-end and collaborating with the team through reviews and iterative releases.",
    cert: false,
    url: "",
  },
  {
    company: "Future Interns",
    role: "UI/UX Designer (Intern)",
    period: "Feb — Apr 2026 · Remote",
    desc: "Completed real-world UI/UX design tasks, researching user needs, mapping journeys and designing clean, accessible interfaces and prototypes, delivered remotely against clear briefs and deadlines.",
    cert: false,
    url: "",
  },
  {
    company: "Yencomad Construction Plc",
    role: "WordPress Developer (Intern)",
    period: "May 20, 2025 — Present",
    desc: "Experienced in building responsive, fast, and SEO-friendly WordPress websites. Skilled in custom themes, plugin integration, and creating seamless user experiences that support business growth.",
    cert: true,
    url: "https://drive.google.com/file/d/1LKBhCVSmXEzHjkfSXkEjh9mJgKb1Pljx/view?usp=sharing",
  },
  {
    company: "XOKA IT Solution",
    role: "Full Stack Developer (Intern)",
    period: "Jun 30 — Sept 6, 2025",
    desc: "Proficient in developing dynamic, scalable web applications using modern technologies. Experienced in both front-end and back-end development, building responsive interfaces, and ensuring seamless performance across platforms.",
    cert: true,
    url: "https://drive.google.com/file/d/1FkEza3wUQnJy-6nCjaEQ9juP2XJgBzMa/view?usp=sharing",
  },
  {
    company: "Freelance",
    role: "WordPress Developer & Full Stack Developer",
    period: "2024 — Present",
    desc: "Building custom WordPress sites and full-stack web applications for clients worldwide. Focus on clean code, performance optimization, SEO, and ongoing support to help businesses grow online.",
    cert: false,
    url: "",
  },
];

const education = [
  {
    school: "Adama Science and Technology University (ASTU)",
    title: "Bachelor's degree in Computer Science and Engineering",
    period: "2023 — Present",
    desc: "Developing a strong foundation in programming, software development, algorithms, and system design. Gaining practical skills in web development, full-stack applications, and problem-solving to build effective and scalable digital solutions.",
  },
];

const certificates = [
  {
    issuer: "Coursera",
    title: "Introduction to HTML, CSS & JavaScript",
    desc: "A strong foundation in front-end web development — building structured pages, styling responsive layouts, and adding interactivity with JavaScript.",
    url: "https://www.coursera.org/account/accomplishments/verify/BCDVZA01630O",
  },
  {
    issuer: "IBM · Coursera",
    title: "Developing Front-End Apps with React",
    desc: "Component-driven development with React, hooks, state management, and building production-ready single-page applications.",
    url: "https://www.coursera.org/account/accomplishments/verify/S85IYLCZ3YCI",
  },
  {
    issuer: "Udemy",
    title: "Advanced WordPress Course for Professionals",
    desc: "In-depth knowledge of custom theme and plugin development, responsive design, optimization, and SEO best practices.",
    url: "https://www.udemy.com/certificate/UC-bd4734d4-f6bd-494b-9b50-28ff8ed618ce/",
  },
  {
    issuer: "Udemy",
    title: "Complete WordPress Website Developer Course",
    desc: "Mastered full WordPress site creation — installation to deployment, theme customization, plugin integration, and responsive design.",
    url: "https://www.udemy.com/certificate/UC-e7b6890c-28d9-4125-825c-a1128666a9bb/",
  },
  {
    issuer: "Udemy",
    title: "Foundation of Web Development: CSS, Bootstrap, JS, React",
    desc: "Hands-on experience with CSS, Bootstrap, JavaScript, and React — building responsive, interactive, and modern web interfaces.",
    url: "https://www.udemy.com/certificate/UC-29405413-21da-4568-b078-88d9cbbc7801/",
  },
  {
    issuer: "Udemy",
    title: "UI/UX with Figma and Adobe XD",
    desc: "Wireframing, prototyping, and interface design fundamentals — creating intuitive, user-centered digital experiences.",
    url: "https://www.udemy.com/certificate/UC-1101088e-8b77-462c-b075-d67dec11612b/",
  },
  {
    issuer: "Udacity",
    title: "Programming Fundamentals",
    desc: "Algorithms, data structures, and problem-solving fundamentals — the logic behind efficient and scalable software.",
    url: "",
  },
];

const faqs = [
  {
    q: "What services do you offer?",
    a: "I help teams go from idea to live product: UI/UX and product design, website design and development, full-stack web applications, mobile app design, brand identity and logo design. You can hire me for a single phase or the whole journey.",
  },
  {
    q: "What does your design process look like?",
    a: "Every project moves through four stages: discover (goals, users and constraints), define (flows, structure and wireframes), design (high-fidelity UI and interactive prototypes) and deliver (handoff or build, then launch). You review progress at each stage, so there are no surprises at the end.",
  },
  {
    q: "Can you design and build the product, or only design it?",
    a: "Both. I design products and also build them, which means what you approve in the design is exactly what ships. If you already have an engineering team, I deliver clean, well-documented Figma files and stay available to support them during development.",
  },
  {
    q: "How long does a typical project take?",
    a: "It depends on scope. A logo or brand identity is delivered within a week, web or mobile app design takes 1–2 weeks, and a fully developed website or web application takes 2–4 weeks. After our first call you'll receive a clear timeline with milestones.",
  },
  {
    q: "How do we get started?",
    a: "Reach out through the contact page or email with a short description of your project. We'll schedule a free discovery call to discuss your goals, and I'll follow up with a proposal covering scope, timeline and deliverables, usually within 24 hours.",
  },
  {
    q: "Can you improve or redesign an existing product?",
    a: "Yes. I start with a UX audit to identify the issues that hurt usability and conversion the most, then propose a prioritised redesign. Improvements can be rolled out in phases, so your product keeps running while it gets better.",
  },
  {
    q: "How do you handle feedback and revisions?",
    a: "Feedback is built into the process. Each stage includes review rounds, and I share work early through prototypes so we can adjust direction before it becomes costly. Clear, structured feedback keeps the project moving on schedule.",
  },
  {
    q: "Do you work with international clients?",
    a: "Absolutely. I work remotely with clients around the world, communicate fluently in English, and adapt to your time zone for calls and updates. Collaboration happens in tools like Figma, Slack and Google Meet.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Every project includes a support period after launch for fixes and small adjustments. For ongoing work, such as new features, design iterations or continuous improvements, we can set up a flexible retainer.",
  },
];

/* ---------------- Page ---------------- */

export default function AboutPage() {
  return (
    <section className="max-w-[1320px] mx-auto pb-10 space-y-28">
      <Hero />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <FAQSection />
    </section>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  return (
    <div className="grid lg:grid-cols-[420px_1fr] gap-8 lg:gap-12 items-stretch">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-panel rounded-[28px] border border-line p-3 overflow-hidden h-full flex flex-col"
      >
        <div className="relative rounded-[22px] overflow-hidden flex-1 min-h-[360px]">
          <Image
            src="/profile.jpg"
            alt="Samuel Tesfachew"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover grayscale contrast-[1.05] brightness-[0.9]"
          />
          <div className="absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs bg-black/50 backdrop-blur border border-white/10">
            <span className="relative flex w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            Available for hire
          </div>
        </div>
      </motion.div>

      <div>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-accent text-xs uppercase tracking-[0.25em]"
        >
          Hello,
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-3 font-display tracking-tight text-balance text-3xl sm:text-4xl lg:text-[44px] leading-[1.05]"
        >
          I&apos;m <span className="text-accent">Samuel</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-muted text-sm md:text-base leading-relaxed max-w-2xl"
        >
          A product designer (UI/UX) who designs, builds and ships. I turn
          complex problems into clear, intuitive experiences, grounded in
          research, shaped through thoughtful interaction design and refined
          down to the last pixel. Because I also build what I design, nothing is
          lost between the idea and the live product: every flow, state and
          detail reaches your users exactly as intended. I partner with startups
          and businesses to create products people enjoy using and brands they
          remember.{" "}
          <span className="text-white">Let&apos;s design something great together.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 flex items-center gap-3 flex-wrap"
        >
          <a
            href="/cv.pdf"
            className="group inline-flex items-center gap-2 bg-accent text-black font-medium pl-2 pr-5 py-2.5 rounded-full hover:shadow-glow transition-shadow"
          >
            <span className="w-8 h-8 rounded-full bg-black text-accent flex items-center justify-center group-hover:translate-y-0.5 transition-transform">
              <Download size={15} />
            </span>
            Download CV
          </a>
          <a
            href="mailto:sami.bachiti@gmail.com"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-line text-sm hover:border-accent hover:text-accent transition-colors"
          >
            Hire Me <ArrowUpRight size={14} />
          </a>
        </motion.div>

        {/* Personal info grid */}
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="spotlight mt-8 grid sm:grid-cols-2 gap-x-8 gap-y-3 bg-panel border border-line rounded-2xl p-5"
        >
          {personal.map(([k, v, isAvailable]) => (
            <div key={k} className="flex justify-between items-baseline gap-3 border-b border-line/60 pb-3 last:border-0 sm:[&:nth-last-child(2)]:border-0">
              <dt className="text-xs text-muted uppercase tracking-wider">{k}</dt>
              <dd className={`text-sm text-right ${isAvailable ? "text-accent font-medium inline-flex items-center gap-1.5" : ""}`}>
                {isAvailable && <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />}
                {v}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </div>
  );
}

/* ---------------- Skills ---------------- */

function SkillRing({
  level,
  color,
  size = 110,
}: {
  level: number;
  color: string;
  size?: number;
}) {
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
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#1e2920" strokeWidth={4} />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={`${circ}`}
        initial={{ strokeDashoffset: circ }}
        whileInView={{ strokeDashoffset: circ - dash }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
        style={{ transform: "rotate(-90deg)", transformOrigin: "center" }}
      />
    </motion.svg>
  );
}

function SkillsSection() {
  return (
    <div>
      <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="max-w-3xl">
        <p className="text-accent text-xs uppercase tracking-[0.25em]">My Skills</p>
        <h2 className="mt-3 font-display text-2xl md:text-3xl lg:text-4xl tracking-tight leading-[1.2] text-balance">
          Tools I work with <span className="highlight-pill">every day</span>.
        </h2>
        <p className="mt-4 text-muted leading-relaxed text-sm md:text-base">
          Design tools to shape the experience, and a modern stack to ship it,
          the tools I reach for on every project.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
        {skills.map((s, i) => (
          <motion.div
            key={s.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            whileHover={{ y: -4 }}
            className="spotlight group relative bg-panel border border-line rounded-2xl p-5 hover:border-accent/60 transition-colors flex items-center gap-4"
          >
            <div className="relative w-[110px] h-[110px] flex-shrink-0 flex items-center justify-center">
              <SkillRing level={s.level} color={s.color} size={110} />
              <img
                src={s.iconUrl}
                alt={s.name}
                width={42}
                height={42}
                loading="lazy"
                className="relative z-10 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="min-w-0">
              <div className="font-display text-base leading-tight">{s.name}</div>
              <div className="text-xs text-muted mt-1">
                <Counter to={s.level} suffix="%" /> proficiency
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Experience ---------------- */

function ExperienceSection() {
  return (
    <div>
      <SectionHeader
        icon={Briefcase}
        eyebrow="My Experience"
        title={
          <>
            Where I&apos;ve put my <span className="highlight-pill">craft</span> to work.
          </>
        }
      />

      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {experience.map((e, i) => (
          <motion.article
            key={e.company}
            {...fadeUp}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            whileHover={{ y: -4 }}
            className="spotlight group bg-panel border border-line rounded-2xl p-6 hover:border-accent/60 transition-colors flex flex-col"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-display text-lg leading-snug">{e.company}</h3>
                <p className="text-sm text-accent mt-1">{e.role}</p>
              </div>
              <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                <Briefcase size={16} />
              </div>
            </div>
            <p className="mt-3 text-xs text-muted">{e.period}</p>
            <p className="mt-4 text-sm text-muted leading-relaxed">{e.desc}</p>
            {e.cert && e.url && (
              <a
                href={e.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent group/link self-start"
              >
                View Certificate
                <ArrowUpRight size={14} className="group-hover/link:rotate-45 transition-transform" />
              </a>
            )}
          </motion.article>
        ))}
      </div>
    </div>
  );
}

/* ---------------- Education ---------------- */

function EducationSection() {
  const [tab, setTab] = useState<"education" | "certificates">("education");

  return (
    <div>
      <SectionHeader
        icon={GraduationCap}
        eyebrow="My Education"
        title={
          <>
            Continuous <span className="highlight-pill">learning</span> &amp; certifications.
          </>
        }
      />

      <div className="mt-8 inline-flex p-1 bg-panel border border-line rounded-full">
        {(["education", "certificates"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`text-sm px-5 py-2 rounded-full transition-all capitalize ${
              tab === t
                ? "bg-accent text-black font-medium"
                : "text-white/70 hover:text-white"
            }`}
          >
            {t === "education" ? "Education" : `Certificates (${certificates.length})`}
          </button>
        ))}
      </div>

      <div className="mt-8">
        <AnimatePresence mode="wait">
          {tab === "education" ? (
            <motion.div
              key="edu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-2 gap-5"
            >
              {education.map((e) => (
                <article key={e.school} className="spotlight bg-panel border border-line rounded-2xl p-6">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent">
                    <GraduationCap size={18} />
                  </div>
                  <h3 className="mt-5 font-display text-xl leading-snug">{e.school}</h3>
                  <p className="text-sm text-accent mt-1">{e.title}</p>
                  <p className="text-xs text-muted mt-2">{e.period}</p>
                  <p className="mt-4 text-sm text-muted leading-relaxed">{e.desc}</p>
                </article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="certs"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {certificates.map((c, i) => (
                <motion.article
                  key={c.title}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -4 }}
                  className="spotlight group bg-panel border border-line rounded-2xl p-6 hover:border-accent/60 transition-colors flex flex-col"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border border-accent/30 text-accent">
                      {c.issuer}
                    </span>
                    <Award size={18} className="text-accent" />
                  </div>
                  <h3 className="mt-4 font-display text-base leading-snug">{c.title}</h3>
                  <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-4">{c.desc}</p>
                  {c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm text-accent group/link self-start"
                    >
                      View Certificate
                      <ArrowUpRight size={14} className="group-hover/link:rotate-45 transition-transform" />
                    </a>
                  ) : (
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm text-muted/70 self-start">
                      Certificate on file
                    </span>
                  )}
                </motion.article>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ---------------- FAQ ---------------- */

function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="grid lg:grid-cols-[1fr_1.6fr] gap-10 items-start">
      <motion.div {...fadeUp} transition={{ duration: 0.6 }}>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">FAQ</p>
        <h2 className="mt-3 font-display text-3xl md:text-4xl lg:text-5xl tracking-tight leading-[1.1] text-balance">
          Get Your <span className="highlight-pill">Answers</span> Here
        </h2>
        <p className="mt-5 text-muted">
          Everything you need to know about working together, from process
          and timelines to collaboration and support. Don&apos;t see your
          question? Reach out; I usually reply within 24 hours.
        </p>
      </motion.div>

      <div className="space-y-3">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <motion.div
              key={f.q}
              {...fadeUp}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="spotlight bg-panel border border-line rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-white/[0.02] transition-colors"
              >
                <span className="font-medium">{f.q}</span>
                <span
                  className={`flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all ${
                    isOpen
                      ? "bg-accent text-black border-accent rotate-180"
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
                    <div className="px-5 pb-5 text-muted leading-relaxed flex gap-3">
                      <CheckCircle2 size={18} className="text-accent flex-shrink-0 mt-0.5" />
                      <p>{f.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Helper ---------------- */

function SectionHeader({
  icon: Icon,
  eyebrow,
  title,
}: {
  icon: any;
  eyebrow: string;
  title: React.ReactNode;
}) {
  return (
    <div className="flex items-end gap-4">
      <div className="hidden sm:flex w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 items-center justify-center text-accent">
        <Icon size={20} />
      </div>
      <div>
        <p className="text-accent text-xs uppercase tracking-[0.25em]">{eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl md:text-3xl lg:text-4xl tracking-tight leading-[1.1] text-balance max-w-3xl">
          {title}
        </h2>
      </div>
    </div>
  );
}
