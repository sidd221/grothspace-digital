"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  tiltStrength?: number;
}

export function GlassCard({ children, className, tiltStrength = 10 }: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50, active: false });
  const prefersReducedMotion = useReducedMotion();

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    setGlow({ x: px * 100, y: py * 100, active: true });

    if (prefersReducedMotion) return;
    setTilt({
      ry: (px - 0.5) * tiltStrength,
      rx: -(py - 0.5) * tiltStrength,
    });
  }

  function handleMouseLeave() {
    setTilt({ rx: 0, ry: 0 });
    setGlow((g) => ({ ...g, active: false }));
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      style={{ transformStyle: "preserve-3d", perspective: 800 }}
      className={cn(
        "glass group relative overflow-hidden rounded-2xl transition-colors duration-300 hover:border-white/20",
        className
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: glow.active
            ? `radial-gradient(280px circle at ${glow.x}% ${glow.y}%, rgba(0,245,255,0.14), transparent 65%)`
            : undefined,
        }}
      />
      <div style={{ transform: "translateZ(24px)" }} className="relative h-full">
        {children}
      </div>
    </motion.div>
  );
}
