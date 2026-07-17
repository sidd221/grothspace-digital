import { Camera, Briefcase, AtSign, ArrowUp } from "lucide-react";
import { navLinks, services, siteConfig } from "@/lib/site-config";
import { useLenis } from "./smooth-scroll";

export function Footer() {
  const { scrollTo } = useLenis();
  return (
    <footer className="relative border-t border-white/5 pt-16">
      <div className="mx-auto max-w-6xl px-6 pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-xl font-semibold tracking-tight">
              Growth<span className="text-accent">Sphere</span>{" "}
              <span className="text-muted">Digital</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="mt-6 flex gap-3">
              <SocialIcon href={siteConfig.social.instagram} icon={Camera} label="Instagram" />
              <SocialIcon href={siteConfig.social.linkedin} icon={Briefcase} label="LinkedIn" />
              <SocialIcon href={siteConfig.social.twitter} icon={AtSign} label="X / Twitter" />
            </div>
          </div>

          <nav aria-label="Footer Navigation">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Navigate</p>
            <ul className="mt-4 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-ink/80 hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer Services">
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Services</p>
            <ul className="mt-4 flex flex-col gap-3">
              {services.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a href="#services" className="text-sm text-ink/80 hover:text-accent">
                    {service.title}
                  </a>
                </li>
              ))}
              <li>
                <a href="https://siddhantsinha.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-sm text-ink/80 hover:text-accent">
                  Portfolio
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-xs text-muted sm:flex-row">
          <div className="flex flex-col items-center gap-4 sm:flex-row">
            <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
            <p className="hidden sm:block">•</p>
            <p>Designed By: Siddhant Sinha</p>
          </div>
          <div className="flex flex-col items-center gap-6 sm:flex-row">
            <p>{siteConfig.address}</p>
            <button
              onClick={() => scrollTo("#top")}
              aria-label="Scroll back to top"
              data-cursor-hover
              className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-ink transition-colors hover:bg-accent hover:text-bg hover:border-accent"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: typeof Camera;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor-hover
      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-accent/40 hover:text-accent"
    >
      <Icon className="h-4 w-4" />
    </a>
  );
}
