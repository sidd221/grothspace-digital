"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface LoaderProps {
  onFinished: () => void;
}

export function Loader({ onFinished }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const start = performance.now();
    const total = 1900;
    let raf: number;

    function tick(now: number) {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / total) * 100);
      setProgress(Math.floor(pct));
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setDone(true), 250);
      }
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence onExitComplete={onFinished}>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-bg"
        >
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 24 }).map((_, i) => (
              <span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-accent/70"
                style={{
                  left: `${(i * 37) % 100}%`,
                  top: `${(i * 53) % 100}%`,
                  animation: `float ${5 + (i % 5)}s ease-in-out ${i * 0.15}s infinite`,
                  opacity: 0.4,
                }}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative flex flex-col items-center gap-6"
          >
            <div className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Growth<span className="text-accent">Sphere</span>{" "}
              <span className="text-muted">Digital</span>
            </div>

            <div className="relative h-px w-56 overflow-hidden bg-white/10 sm:w-72">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-accent to-accent-2"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="font-display text-xs tracking-[0.3em] text-muted">
              {String(progress).padStart(2, "0")}%
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
