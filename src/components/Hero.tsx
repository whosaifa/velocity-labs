"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer, fadeIn } from "@/lib/animations";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Geometric floating elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-[10%] w-20 h-20 border border-accent/20 rotate-45 animate-float" />
        <div className="absolute top-40 right-[15%] w-12 h-12 bg-accent/5 rotate-12 animate-float-delay" />
        <div className="absolute bottom-32 left-[20%] w-16 h-16 border border-accent/10 rotate-[30deg] animate-float-delay-2" />
        <div className="absolute top-1/3 right-[8%] w-32 h-32 border border-white/[0.03] rounded-full animate-float-delay" />
        <div className="absolute bottom-20 right-[25%] w-8 h-8 bg-accent/10 rounded-full animate-float" />

        {/* Diagonal accent line */}
        <div className="absolute top-0 right-0 w-[1px] h-[140%] bg-gradient-to-b from-transparent via-accent/20 to-transparent rotate-[25deg] origin-top-right" />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent pointer-events-none" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8 text-center"
      >
        {/* Badge */}
        <motion.div variants={fadeUp} className="mb-8">
          <span className="inline-flex items-center gap-2 border border-border px-4 py-2 rounded-full text-xs font-mono text-muted tracking-widest uppercase">
            <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            Performance Optimization Protocol
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9]"
        >
          Outperform
          <br />
          <span className="text-accent">your limits.</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={fadeUp}
          className="mt-8 text-lg sm:text-xl text-muted max-w-2xl mx-auto leading-relaxed"
        >
          The science-backed system that founders, athletes, and operators use to
          maximize mental clarity, physical output, and sustained energy — without
          the crash.
        </motion.p>

        {/* CTA */}
        <motion.div variants={fadeUp} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="bg-accent text-background font-semibold px-8 py-4 rounded-sm text-base hover:bg-accent-dim transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,160,0.3)]"
          >
            Start Optimizing
          </a>
          <a
            href="#process"
            className="border border-border text-foreground font-medium px-8 py-4 rounded-sm text-base hover:border-accent/50 hover:text-accent transition-all duration-300"
          >
            See the Protocol
          </a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          variants={fadeIn}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {[
            { value: "10K+", label: "Subscribers" },
            { value: "94%", label: "Retention" },
            { value: "3.2x", label: "Avg. Output Gain" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-accent font-mono">
                {stat.value}
              </div>
              <div className="text-xs text-muted mt-1 tracking-wide uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-5 h-8 border border-muted/30 rounded-full flex justify-center">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1 h-2 bg-accent rounded-full mt-1.5"
          />
        </div>
      </motion.div>
    </section>
  );
}
