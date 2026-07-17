"use client";

import { useEffect, useState } from "react";

export function FloatingParticles() {
  const [particles, setParticles] = useState<any[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        size: Math.random() * 4 + 2, // 2px to 6px
        left: Math.random() * 100, // 0% to 100%
        top: Math.random() * 100, // 0% to 100%
        duration: Math.random() * 15 + 10, // 10s to 25s
        delay: Math.random() * -20, // Negative delay to start at random points
        opacity: Math.random() * 0.5 + 0.3,
      }))
    );
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-accent mix-blend-screen"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            top: `${p.top}%`,
            opacity: p.opacity,
            boxShadow: `0 0 ${p.size * 2}px var(--color-accent)`,
            animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}
