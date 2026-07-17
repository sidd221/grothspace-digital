"use client";

import { Star } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Marquee } from "@/components/ui/marquee";
import { testimonials } from "@/lib/site-config";

export function Testimonials() {
  return (
    <section id="testimonials" className="section-pad relative overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Client voices"
          title="We hear this on the monthly calls, not just in reviews."
        />
      </div>

      <div className="mt-16 flex flex-col gap-6">
        <Marquee>
          {testimonials.map((t) => (
            <TestimonialCard key={t.id} {...t} />
          ))}
        </Marquee>
        <Marquee reverse>
          {[...testimonials].reverse().map((t) => (
            <TestimonialCard key={`${t.id}-r`} {...t} />
          ))}
        </Marquee>
      </div>
    </section>
  );
}

function TestimonialCard({
  quote,
  name,
  role,
  company,
}: {
  quote: string;
  name: string;
  role: string;
  company: string;
}) {
  return (
    <div className="glass mx-3 flex w-[340px] flex-col gap-4 rounded-2xl p-6 sm:w-[400px]">
      <div className="flex gap-1 text-accent">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3.5 w-3.5 fill-current" />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-ink/90">&ldquo;{quote}&rdquo;</p>
      <div className="mt-auto flex items-center gap-3 pt-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent/30 to-accent-2/30 font-display text-sm">
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-muted">
            {role}, {company}
          </p>
        </div>
      </div>
    </div>
  );
}
