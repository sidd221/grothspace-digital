"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { stats } from "@/lib/site-config";

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-pad relative border-y border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Why choose us"
          title="Results you can check yourself in Search Console."
          description="No vanity metrics. Every number below is something we can pull up on a live dashboard in your first call."
        />

        <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 text-center sm:p-8"
            >
              <div className="font-display text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-3 text-sm text-muted">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
