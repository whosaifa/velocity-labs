"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, slideInLeft, slideInRight } from "@/lib/animations";

const credentials = [
  "Protocols developed with PhD-level researchers in exercise physiology, neuroscience, and nutrition science",
  "Backed by 200+ peer-reviewed studies across sleep optimization, cognitive performance, and metabolic health",
  "Battle-tested by 10,000+ subscribers — from Fortune 500 execs to professional athletes",
  "Continuously updated based on emerging research and real-world member data",
];

export default function About() {
  return (
    <section id="about" className="relative py-32 lg:py-40">
      {/* Diagonal background */}
      <div className="absolute inset-0 clip-diagonal bg-[#080808]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left: Visual */}
          <motion.div variants={slideInLeft} className="relative">
            <div className="aspect-square max-w-md mx-auto lg:mx-0 relative">
              {/* Placeholder abstract visual */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-sm border border-border" />
              <div className="absolute inset-8 border border-accent/20 rounded-sm rotate-3" />
              <div className="absolute inset-16 border border-accent/10 rounded-sm -rotate-2" />

              {/* Center content */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 bg-accent/10 rounded-full flex items-center justify-center">
                    <svg className="w-10 h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                    </svg>
                  </div>
                  <div className="text-accent font-mono text-sm tracking-widest">
                    EST. 2023
                  </div>
                  <div className="text-xl font-bold mt-1">
                    VELOCITY<span className="text-accent">LABS</span>
                  </div>
                </div>
              </div>

              {/* Floating geometric accents */}
              <div className="absolute -top-4 -right-4 w-8 h-8 border border-accent/30 rotate-45 animate-float" />
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-accent/10 rotate-12 animate-float-delay" />
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div variants={slideInRight}>
            <span className="text-accent font-mono text-sm tracking-widest uppercase">
              Why Us
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-bold tracking-tighter leading-tight">
              Science-driven.
              <br />
              <span className="text-muted">Field-tested.</span>
            </h2>
            <p className="mt-6 text-muted text-lg leading-relaxed">
              Velocity Labs was built by operators, for operators. We got tired of
              wellness brands selling vibes instead of results — so we built a
              performance system grounded in hard science and real-world data.
            </p>

            <div className="mt-10 flex flex-col gap-4">
              {credentials.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-1.5 w-1.5 h-1.5 bg-accent rounded-full shrink-0" />
                  <p className="text-sm text-muted leading-relaxed">{item}</p>
                </div>
              ))}
            </div>

            {/* Trust bar */}
            <div className="mt-12 pt-8 border-t border-border grid grid-cols-3 gap-6">
              {[
                { value: "200+", label: "Studies Referenced" },
                { value: "12", label: "PhD Advisors" },
                { value: "3yr", label: "Track Record" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-bold text-accent font-mono">
                    {stat.value}
                  </div>
                  <div className="text-xs text-muted mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
