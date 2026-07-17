"use client";

import { useState, type ReactNode } from "react";
import { Loader } from "./loader";
import { SmoothScroll } from "./smooth-scroll";
import { AmbientBackground } from "./ambient-background";
import { CursorGlow } from "@/components/ui/cursor-glow";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { FloatingCTA } from "./floating-cta";

export function AppShell({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true);

  return (
    <SmoothScroll>
      <AmbientBackground />
      <CursorGlow />
      {loading && <Loader onFinished={() => setLoading(false)} />}
      <Navbar />
      <main>{children}</main>
      <Footer />
      <FloatingCTA />
    </SmoothScroll>
  );
}
