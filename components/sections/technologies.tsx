"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { technologies } from "@/lib/site-config";

export function Technologies() {
  const ringA = technologies.slice(0, 5);
  const ringB = technologies.slice(5);

  return (
    <section id="technologies" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our stack"
          title="Powered by tools that actually move the needle."
        />

        <div className="relative mx-auto mt-16 flex h-[360px] w-full max-w-xl items-center justify-center sm:h-[440px]">
          <div className="absolute h-40 w-40 rounded-full border border-white/10 sm:h-52 sm:w-52" />
          <div className="absolute h-64 w-64 rounded-full border border-white/[0.06] sm:h-80 sm:w-80" />

          <div className="glass relative z-10 flex h-20 w-20 flex-col items-center justify-center rounded-full text-center sm:h-24 sm:w-24">
            <span className="font-display text-lg font-semibold text-accent sm:text-xl">JW</span>
            <span className="text-[9px] uppercase tracking-widest text-muted">Digital</span>
          </div>

          {ringA.map((tech, i) => (
            <div
              key={tech}
              className="animate-orbit absolute [--orbit-radius:112px] sm:[--orbit-radius:150px]"
              style={{ animationDelay: `${-(i / ringA.length) * 24}s` }}
            >
              <span className="glass whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium text-ink/90 sm:text-sm">
                {tech}
              </span>
            </div>
          ))}

          {ringB.map((tech, i) => (
            <div
              key={tech}
              className="animate-orbit-reverse absolute [--orbit-radius:180px] sm:[--orbit-radius:230px]"
              style={{ animationDelay: `${-(i / ringB.length) * 30}s` }}
            >
              <span className="glass whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-medium text-ink/90 sm:text-sm">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
