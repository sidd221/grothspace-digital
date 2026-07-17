"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site-config";
import { useLenis } from "./smooth-scroll";
import { MagneticButton } from "@/components/ui/magnetic-button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { scrollTo } = useLenis();

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 40);

      // Robust scrollspy
      const sections = document.querySelectorAll("section[id]");
      let currentActive = "";
      
      sections.forEach((section) => {
        const rect = section.getBoundingClientRect();
        // If the top of the section is above the middle of the screen, 
        // and the bottom is also below the top of the screen
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= 100) {
          currentActive = section.id;
        }
      });
      
      if (currentActive) {
        setActiveSection(currentActive);
      }
    }
    
    // Initial check
    setTimeout(handleScroll, 100);
    
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function handleNavClick(href: string) {
    setMenuOpen(false);
    scrollTo(href);
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 transition-all duration-500 sm:px-6 ${
            scrolled ? "glass-strong py-2.5 shadow-[0_8px_40px_-16px_rgba(0,245,255,0.15)]" : "py-1"
          }`}
        >
          <button
            onClick={() => scrollTo("#top")}
            className="font-display text-lg font-semibold tracking-tight"
            data-cursor-hover
          >
            Growth<span className="text-accent">Sphere</span>{" "}
            <span className="hidden text-muted sm:inline">Digital</span>
          </button>

          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  data-cursor-hover
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${
                    isActive ? "text-ink font-medium" : "text-muted hover:bg-white/5 hover:text-ink"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.1)] border border-white/20 backdrop-blur-md"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:block">
            <MagneticButton>
              <button
                onClick={() => handleNavClick("#contact")}
                data-cursor-hover
                className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-medium text-bg transition-colors hover:bg-accent"
              >
                Book Consultation
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </MagneticButton>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-full p-2 md:hidden"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="flex h-full flex-col items-center justify-center gap-8 px-6"
            >
              {navLinks.map((link, i) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <motion.button
                    key={link.href}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.15 + i * 0.06 }}
                    onClick={() => handleNavClick(link.href)}
                    className={`font-display text-3xl font-medium transition-colors ${
                      isActive ? "text-accent" : "text-ink"
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15 + navLinks.length * 0.06 }}
                onClick={() => handleNavClick("#contact")}
                className="mt-4 rounded-full bg-accent px-7 py-3 text-sm font-medium text-bg"
              >
                Book Consultation
              </motion.button>
              <a href={`tel:${siteConfig.phone}`} className="text-sm text-muted">
                {siteConfig.phone}
              </a>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
