"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import PageHeader from "@/components/PageHeader";
import Counter from "@/components/Counter";

const skills = [
  { name: "UI / UX Design", level: 96 },
  { name: "React / Next.js", level: 92 },
  { name: "Node.js / APIs", level: 88 },
  { name: "Webflow / Framer", level: 90 },
  { name: "Motion & Interaction", level: 85 },
];

const timeline = [
  { year: "2024", title: "Senior Product Designer", company: "Linear Labs" },
  { year: "2022", title: "Fullstack Developer", company: "Stripe (contract)" },
  { year: "2020", title: "UI/UX Designer", company: "Framer Studio" },
  { year: "2018", title: "Frontend Developer", company: "Freelance" },
];

export default function AboutPage() {
  return (
    <section className="max-w-[1320px] mx-auto pb-20">
      <PageHeader
        eyebrow="About me"
        title={
          <>
            Designing <span className="highlight-pill">products</span> people{" "}
            actually love using.
          </>
        }
        description="I'm Isak — a fullstack developer and UI/UX designer with 10+ years crafting interfaces, brands, and end-to-end web products for ambitious startups."
      />

      <div className="mt-14 grid lg:grid-cols-[420px_1fr] gap-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative aspect-[4/5] rounded-[24px] overflow-hidden border border-line bg-panel"
        >
          <Image
            src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=900&auto=format&fit=crop"
            alt="Portrait"
            fill
            sizes="(max-width: 1024px) 100vw, 420px"
            className="object-cover grayscale"
          />
          <div className="absolute bottom-4 left-4 right-4 glass border border-white/10 rounded-2xl p-4 flex items-center gap-4">
            <span className="relative flex w-2.5 h-2.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-70 animate-ping" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <div className="text-xs">
              <div className="font-medium">Currently in Cupertino, CA</div>
              <div className="text-muted">Open to remote collaborations</div>
            </div>
          </div>
        </motion.div>

        <div>
          <div className="grid grid-cols-3 gap-4">
            {[
              { n: 10, s: "+", l: "Years exp." },
              { n: 120, s: "+", l: "Projects shipped" },
              { n: 6, s: "x", l: "Industry awards" },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i, duration: 0.5 }}
                className="bg-panel border border-line rounded-2xl p-5"
              >
                <div className="font-display text-3xl">
                  <Counter to={s.n} suffix={s.s} />
                </div>
                <div className="text-xs text-muted mt-1">{s.l}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10">
            <h3 className="font-display text-xl mb-5">Skill set</h3>
            <div className="space-y-4">
              {skills.map((s, i) => (
                <div key={s.name}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span>{s.name}</span>
                    <span className="text-muted">{s.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-line overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full bg-accent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12">
            <h3 className="font-display text-xl mb-5">Experience</h3>
            <ol className="relative border-l border-line ml-2">
              {timeline.map((t, i) => (
                <motion.li
                  key={t.year}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="pl-6 pb-6"
                >
                  <span className="absolute -left-[7px] mt-1.5 w-3 h-3 rounded-full bg-accent shadow-glow" />
                  <div className="text-xs text-muted">{t.year}</div>
                  <div className="font-medium">{t.title}</div>
                  <div className="text-sm text-muted">{t.company}</div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
