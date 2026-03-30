"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const benefits = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
    title: "Sustained Energy",
    description:
      "No crashes. No jitters. Clean, all-day energy through optimized nutrition timing, smart supplementation, and circadian protocol.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
      </svg>
    ),
    title: "Razor-Sharp Focus",
    description:
      "Enter deep work states on command. Our cognitive stack eliminates brain fog and gives you 4+ hours of uninterrupted clarity daily.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182M17.015 4.653V9.65" />
      </svg>
    ),
    title: "Accelerated Recovery",
    description:
      "Sleep deeper. Recover faster. Our recovery protocols cut downtime in half so you can train harder and work longer — sustainably.",
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
      </svg>
    ),
    title: "Measurable Results",
    description:
      "Track your HRV, sleep quality, cognitive scores, and output metrics. If it's not measurable, it's not in our protocol.",
  },
];

export default function Solution() {
  return (
    <section id="solution" className="relative py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.span
            variants={fadeUp}
            className="text-accent font-mono text-sm tracking-widest uppercase"
          >
            The Solution
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter"
          >
            Your unfair
            <span className="text-accent"> advantage.</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-6 text-muted text-lg leading-relaxed">
            Velocity Labs delivers a complete performance system — not random
            tips. Every protocol is evidence-based, field-tested, and designed
            for people who refuse to settle for average.
          </motion.p>
        </motion.div>

        {/* Benefits grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid sm:grid-cols-2 gap-6"
        >
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              variants={fadeUp}
              className="group relative bg-card border border-border rounded-sm p-8 lg:p-10 hover:border-accent/30 transition-all duration-500"
            >
              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
                <div className="absolute top-0 right-0 w-[1px] h-6 bg-accent/30 group-hover:h-10 transition-all duration-500" />
                <div className="absolute top-0 right-0 h-[1px] w-6 bg-accent/30 group-hover:w-10 transition-all duration-500" />
              </div>

              <div className="text-accent mb-6">{benefit.icon}</div>
              <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {benefit.description}
              </p>

              {/* Number watermark */}
              <span className="absolute bottom-4 right-6 text-7xl font-bold text-white/[0.02] font-mono">
                0{i + 1}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
