"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { processSteps } from "@/lib/site-config";

export function ProcessTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="section-pad relative">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="How we work"
          title="A five-stage process, refined over six years."
          description="No 40-page decks that go nowhere. Every stage ends in something shipped or something decided."
        />

        <div ref={containerRef} className="relative mt-20">
          <div className="absolute left-[19px] top-0 h-full w-px bg-white/10 sm:left-1/2 sm:-translate-x-1/2" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-[19px] top-0 w-px bg-gradient-to-b from-accent to-accent-2 sm:left-1/2 sm:-translate-x-1/2"
          />

          <div className="flex flex-col gap-14">
            {processSteps.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <div
                  key={step.id}
                  className={`relative flex items-start gap-6 sm:items-center ${
                    isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-[19px] top-1.5 z-10 -translate-x-1/2 sm:left-1/2">
                    <motion.span
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.4, ease: "backOut" }}
                      className="block h-3 w-3 rounded-full bg-accent shadow-[0_0_16px_2px_rgba(0,245,255,0.6)]"
                    />
                  </div>

                  <div className="hidden flex-1 sm:block" />

                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="glass ml-10 flex-1 rounded-2xl p-6 sm:ml-0 sm:p-7"
                  >
                    <span className="font-display text-sm text-accent">{step.number}</span>
                    <h3 className="mt-2 font-display text-2xl font-medium tracking-tight">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
