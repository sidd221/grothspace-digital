"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { portfolioItems } from "@/lib/site-config";

export function Portfolio() {
  return (
    <section id="portfolio" className="section-pad relative border-y border-white/5">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Selected work"
          title="Case studies, not just a client logo wall."
          description="A sample of recent engagements across the verticals we know best."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
            >
              <GlassCard className="group flex h-full flex-col p-0" tiltStrength={6}>
                <div
                  className="relative flex h-40 items-end overflow-hidden p-5"
                >
                  {item.image && (
                    <Image
                      src={item.image}
                      alt={`${item.client} - ${item.category} Case Study`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="absolute inset-0 object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  {/* Color overlay to maintain text readability and brand aesthetic */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-90 mix-blend-multiply`} />
                  <div className="absolute inset-0 bg-bg/40" />
                  <div className="grid-bg absolute inset-0 opacity-30" />
                  
                  <span className="relative z-10 rounded-full border border-white/15 bg-bg/60 px-3 py-1 text-xs uppercase tracking-wider backdrop-blur-md">
                    {item.category}
                  </span>
                  <ArrowUpRight className="absolute right-5 top-5 z-10 h-5 w-5 text-white/80 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <h3 className="font-display text-lg font-medium tracking-tight">
                    {item.client}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                  <p className="mt-auto pt-2 text-sm font-medium text-success">{item.result}</p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
