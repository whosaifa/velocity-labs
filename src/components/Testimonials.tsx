"use client";

import { motion } from "framer-motion";
import { fadeUp, staggerContainer } from "@/lib/animations";

const testimonials = [
  {
    quote:
      "I went from 4 hours of real deep work to consistently hitting 6+. My trading P&L jumped 40% in two months. This isn't placebo — the data backs it up.",
    name: "Marcus Chen",
    role: "Quantitative Trader",
    metric: "+40% P&L",
  },
  {
    quote:
      "I've tried every supplement stack and biohacking gadget. Velocity Labs was the first thing that actually gave me a system. My HRV is up 23% and I'm sleeping like I did in college.",
    name: "Sarah Okafor",
    role: "Series B Founder & CEO",
    metric: "+23% HRV",
  },
  {
    quote:
      "Recovery was my bottleneck. I was training hard but never adapting. The Velocity protocol cut my recovery time almost in half. I'm hitting PRs I set at 25 — and I'm 34.",
    name: "Jake Morrison",
    role: "CrossFit Competitor",
    metric: "2x Recovery Speed",
  },
  {
    quote:
      "As a surgeon, cognitive endurance isn't optional. Velocity Labs helped me maintain peak focus through 10+ hour procedures. The difference is night and day.",
    name: "Dr. Priya Patel",
    role: "Cardiothoracic Surgeon",
    metric: "10hr+ Focus",
  },
  {
    quote:
      "I was skeptical. Another 'optimize your life' thing. But the weekly protocols are so specific and actionable — I actually follow through. Down 12lbs, up in every metric.",
    name: "Tom Alvarez",
    role: "Startup Operator & Angel Investor",
    metric: "-12lbs Body Fat",
  },
  {
    quote:
      "This replaced three apps, two coaches, and a shelf of supplements I wasn't taking correctly. One system. Clear results. That's what high performers actually need.",
    name: "Rina Watanabe",
    role: "Olympic Track Athlete",
    metric: "3 Apps Replaced",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 lg:py-40">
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
            Results
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter"
          >
            Built for people who
            <span className="text-accent"> measure everything.</span>
          </motion.h2>
        </motion.div>

        {/* Testimonials grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              className="group relative bg-card border border-border rounded-sm p-8 hover:border-accent/30 transition-all duration-500 flex flex-col"
            >
              {/* Metric badge */}
              <div className="mb-6">
                <span className="inline-block bg-accent/10 text-accent text-xs font-mono font-semibold px-3 py-1.5 rounded-full">
                  {t.metric}
                </span>
              </div>

              {/* Quote */}
              <p className="text-sm text-muted leading-relaxed flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{t.name}</div>
                    <div className="text-xs text-muted">{t.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
