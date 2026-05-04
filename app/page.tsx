"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import ProfileCard from "@/components/ProfileCard";
import AwardBadge from "@/components/AwardBadge";
import Ribbon from "@/components/Ribbon";
import Counter from "@/components/Counter";
import { Logoipsum } from "@/components/Logoipsum";
import { Users } from "lucide-react";

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function HomePage() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-6 lg:gap-10 max-w-[1320px] mx-auto">
      {/* Left card */}
      <ProfileCard />

      {/* Right hero */}
      <div className="relative flex flex-col justify-between min-h-[600px] lg:min-h-[660px] py-2 lg:py-4">
        {/* author chip */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span className="relative w-10 h-10 rounded-full overflow-hidden border border-line">
            <Image
              src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=200&auto=format&fit=crop"
              alt="Alexander"
              fill
              sizes="40px"
              className="object-cover grayscale"
            />
          </span>
          <div className="text-sm leading-tight">
            <div className="font-medium">Alexander Isak</div>
            <div className="text-muted text-xs">UI Designer & No-Code Developer</div>
          </div>
        </motion.div>

        {/* headline + ribbon */}
        <div className="relative mt-8 lg:mt-6">
          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display font-medium tracking-tight text-balance text-[40px] sm:text-5xl lg:text-[64px] xl:text-[72px] leading-[1.05]"
          >
            I&apos;m building <span className="highlight-pill">websites</span>
            <br className="hidden sm:block" />
            <span className="highlight-pill">&amp; brands</span> that people
            <br className="hidden sm:block" /> remember.
          </motion.h1>

          {/* ribbon + badge floating right */}
          <div className="relative mt-6 lg:mt-2 lg:absolute lg:right-0 lg:bottom-[-20px] lg:w-[58%] pointer-events-none">
            <div className="relative">
              <Ribbon />
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute right-[18%] top-[10%] animate-floaty"
              >
                <AwardBadge size={170} />
              </motion.div>
            </div>
          </div>
        </div>

        {/* stats + clients */}
        <div className="mt-10 lg:mt-auto pt-10 relative z-10">
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-10"
          >
            <div>
              <div className="font-display text-4xl lg:text-5xl font-medium">
                <Counter to={10} suffix="+" />
              </div>
              <div className="text-xs text-muted mt-1">Year of experience</div>
            </div>
            <div>
              <div className="font-display text-4xl lg:text-5xl font-medium">
                <Counter to={6} suffix="x" />
              </div>
              <div className="text-xs text-muted mt-1">Industry Awards</div>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="mt-8 flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 text-muted text-xs">
              <Users size={14} /> Our clients (2015-25)
            </div>
            <div className="flex items-center gap-10 flex-wrap">
              <Logoipsum variant={1} />
              <Logoipsum variant={2} />
              <Logoipsum variant={3} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
