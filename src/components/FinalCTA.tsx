"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

export default function FinalCTA() {
  return (
    <section id="cta" className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 grid-bg" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px]" />

      {/* Geometric accents */}
      <div className="absolute top-20 left-[10%] w-16 h-16 border border-accent/10 rotate-45 animate-float" />
      <div className="absolute bottom-20 right-[10%] w-12 h-12 border border-accent/10 rotate-12 animate-float-delay" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative z-10 max-w-3xl mx-auto px-6 lg:px-8 text-center"
      >
        <motion.span
          variants={fadeUp}
          className="text-accent font-mono text-sm tracking-widest uppercase"
        >
          Start Now
        </motion.span>

        <motion.h2
          variants={fadeUp}
          className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter"
        >
          Stop guessing.
          <br />
          <span className="text-accent">Start optimizing.</span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-6 text-muted text-lg leading-relaxed max-w-xl mx-auto"
        >
          Join 10,000+ high performers who receive our weekly optimization
          protocol. Science-backed strategies delivered every Monday at 6am.
          Free to start.
        </motion.p>

        {/* Subscribe form */}
        <motion.form
          variants={fadeUp}
          onSubmit={(e) => e.preventDefault()}
          className="mt-10 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-card border border-border rounded-sm px-5 py-4 text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
            required
          />
          <button
            type="submit"
            className="bg-accent text-background font-semibold px-8 py-4 rounded-sm text-sm hover:bg-accent-dim transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,160,0.3)] shrink-0"
          >
            Subscribe
          </button>
        </motion.form>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-xs text-muted/50"
        >
          No spam. No fluff. Unsubscribe anytime. Join 10K+ subscribers.
        </motion.p>

        {/* Trust indicators */}
        <motion.div
          variants={fadeUp}
          className="mt-12 flex items-center justify-center gap-6 text-xs text-muted/40"
        >
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
            </svg>
            SSL Encrypted
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
            </svg>
            Free Forever Tier
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
            Cancel Anytime
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
