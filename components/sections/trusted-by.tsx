"use client";

import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";
import { portfolioItems } from "@/lib/site-config";

export function TrustedBy() {
  return (
    <section id="trusted-by" className="relative border-y border-white/5 py-14">
      <div className="mx-auto max-w-6xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-xs uppercase tracking-[0.25em] text-muted"
        >
          Trusted by ambitious businesses across India
        </motion.p>
      </div>

      <Marquee>
        {portfolioItems.concat(portfolioItems).map((item, i) => (
          <div
            key={`${item.id}-${i}`}
            className="mx-3 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-6 py-3 text-sm font-medium tracking-wide text-muted/90 whitespace-nowrap"
          >
            {item.client}
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="text-xs text-muted/60">{item.category}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
