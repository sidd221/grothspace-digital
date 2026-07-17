"use client";

import { motion } from "framer-motion";
import {
  Search,
  Code2,
  Gauge,
  MapPin,
  Building2,
  Zap,
  LayoutGrid,
  Palette,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { services } from "@/lib/site-config";

const ICONS: Record<string, LucideIcon> = {
  search: Search,
  code: Code2,
  gauge: Gauge,
  mappin: MapPin,
  building: Building2,
  zap: Zap,
  layout: LayoutGrid,
  palette: Palette,
  trending: TrendingUp,
};

export function Services() {
  return (
    <section id="services" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="What we do"
          title="Every lever that moves your business up the page — and up the P&L."
          description="Nine disciplines, one accountable team. We rarely hand you off between specialists who don't talk to each other."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              >
                <GlassCard className="flex h-full flex-col gap-5 p-7">
                  <div className="animate-float-slow inline-flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-accent/15 to-accent-2/15 text-accent">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-xl font-medium tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">{service.description}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
