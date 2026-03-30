"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const steps = [
  {
    step: "01",
    title: "Subscribe",
    description:
      "Join Velocity Labs and get immediate access to our performance protocol library, weekly optimization playbooks, and private community.",
  },
  {
    step: "02",
    title: "Assess",
    description:
      "Complete our baseline assessment. We measure your sleep, cognition, energy patterns, and recovery to build your personal optimization map.",
  },
  {
    step: "03",
    title: "Implement",
    description:
      "Follow your custom protocol stack. Each week, we deliver specific, actionable interventions — nutrition timing, supplement protocols, training adjustments, and cognitive routines.",
  },
  {
    step: "04",
    title: "Dominate",
    description:
      "Track your metrics, see measurable gains, and compound your results. Most members report noticeable cognitive and physical improvements within 14 days.",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-32 lg:py-40">
      {/* Diagonal background */}
      <div className="absolute inset-0 clip-diagonal-reverse bg-[#080808]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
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
            The Process
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter"
          >
            Four steps to
            <span className="text-accent"> peak output.</span>
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((item, i) => (
            <motion.div
              key={item.step}
              variants={fadeUp}
              className="relative group"
            >
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-full w-full h-[1px] bg-gradient-to-r from-accent/30 to-transparent z-0" />
              )}

              <div className="relative bg-card border border-border rounded-sm p-8 h-full hover:border-accent/30 transition-all duration-500">
                {/* Step number */}
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-accent font-mono text-3xl font-bold">
                    {item.step}
                  </span>
                  <div className="h-[1px] flex-1 bg-border" />
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center text-muted text-sm mt-12 font-mono"
        >
          Average time to first measurable result:{" "}
          <span className="text-accent font-semibold">14 days</span>
        </motion.p>
      </div>
    </section>
  );
}
