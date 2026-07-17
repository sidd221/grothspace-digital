"use client";

import { ParticleWave } from "@/components/ui/particle-wave";

export function ParticleSection() {
  return (
    <section className="relative w-full h-[60vh] min-h-[400px] md:h-[80vh] bg-bg overflow-hidden border-y border-white/5">
      <ParticleWave className="absolute inset-0" />
    </section>
  );
}
