"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { useLenis } from "@/components/layout/smooth-scroll";

const HEADLINE_WORDS =
  "Grow Your Business Across India with Powerful SEO & High-Converting Websites".split(" ");

export function Hero() {
  const { scrollTo } = useLenis();

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pt-32 pb-20"
    >
      <HeroCanvas />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg/10 via-transparent to-bg" />

      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-muted"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-success" />
          Booking free consultations for Q3 2026
        </motion.div>

        <h1 className="text-balance font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl md:text-7xl">
          {HEADLINE_WORDS.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.045, ease: [0.16, 1, 0.3, 1] }}
              className={`inline-block ${
                ["Powerful", "SEO", "High-Converting", "Websites"].includes(word)
                  ? "text-gradient"
                  : ""
              }`}
            >
              {word}&nbsp;
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="mt-6 max-w-xl text-balance text-lg text-muted"
        >
          Helping businesses dominate Google search results, attract qualified leads, and build
          modern websites that convert visitors into customers.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <button
              onClick={() => scrollTo("#contact")}
              data-cursor-hover
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              Book Free Consultation
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </MagneticButton>
          <MagneticButton>
            <button
              onClick={() => scrollTo("#services")}
              data-cursor-hover
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-white/30 hover:bg-white/5"
            >
              Explore Services
            </button>
          </MagneticButton>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollTo("#trusted-by")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
        className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted"
        aria-label="Scroll to explore"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </section>
  );
}
