"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";

const painPoints = [
  {
    number: "01",
    title: "Brain fog at 2pm",
    description:
      "You're running a company, trading markets, or training for elite competition — and your brain checks out halfway through the day.",
  },
  {
    number: "02",
    title: "Caffeine dependency",
    description:
      "You're stacking stimulants just to feel baseline. Four espressos deep and you still can't focus like you did at 22.",
  },
  {
    number: "03",
    title: "Recovery that takes forever",
    description:
      "Your body doesn't bounce back. Workouts leave you wrecked. Sleep doesn't recharge. You're running at 60% and calling it normal.",
  },
  {
    number: "04",
    title: "Information overload, zero protocol",
    description:
      "You've read the tweets, watched the podcasts, bought the supplements. But you have no system. Just scattered tactics and no results.",
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative py-32 lg:py-40">
      {/* Diagonal background */}
      <div className="absolute inset-0 clip-diagonal bg-[#080808]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start"
        >
          {/* Left: heading */}
          <motion.div variants={slideInLeft}>
            <span className="text-accent font-mono text-sm tracking-widest uppercase">
              The Problem
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.05]">
              You&apos;re leaving
              <br />
              <span className="text-muted">performance on</span>
              <br />
              the table.
            </h2>
            <p className="mt-6 text-muted text-lg leading-relaxed max-w-md">
              High performers don&apos;t have a motivation problem. They have an
              optimization problem. Your hardware is elite — your software needs
              an update.
            </p>

            {/* Decorative element */}
            <div className="mt-10 flex items-center gap-3">
              <div className="h-[1px] w-12 bg-accent/50" />
              <span className="text-xs text-muted font-mono">
                SOUND FAMILIAR?
              </span>
            </div>
          </motion.div>

          {/* Right: pain points */}
          <motion.div
            variants={staggerContainer}
            className="flex flex-col gap-6"
          >
            {painPoints.map((point) => (
              <motion.div
                key={point.number}
                variants={slideInRight}
                className="group relative bg-card border border-border rounded-sm p-6 hover:border-accent/30 transition-all duration-300"
              >
                <div className="flex items-start gap-5">
                  <span className="text-accent/40 font-mono text-sm font-bold mt-1 shrink-0">
                    {point.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold group-hover:text-accent transition-colors">
                      {point.title}
                    </h3>
                    <p className="mt-2 text-muted text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
                {/* Hover accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-accent scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-top" />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
