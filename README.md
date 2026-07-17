# JameenWale Digital — Marketing Site

A premium, animated marketing site for a digital agency serving businesses across India. Built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, React Three Fiber, GSAP and Lenis.

## Signature element

The hero features an interactive 3D network globe — a wireframe sphere with pulsing connection arcs between eight major Indian cities (Patna, Delhi, Mumbai, Bengaluru, Kolkata, Chennai, Hyderabad, Pune), representing the agency's pan-India reach. It rotates continuously and tilts gently toward the cursor.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To build for production:

```bash
npm run build
npm run start
```

**Node 18.18+ required** (developed and tested on Node 22).

## Project structure

```
app/
  layout.tsx          Root layout — fonts, SEO metadata, JSON-LD, viewport
  page.tsx             Homepage — composes all sections
  globals.css          Tailwind v4 theme tokens + global styles
  robots.ts            robots.txt route
  sitemap.ts           sitemap.xml route
  icon.svg             Favicon / app icon

components/
  layout/              App chrome: navbar, footer, loader, smooth scroll,
                        ambient background, floating CTA, app shell
  sections/             One file per homepage section (hero, services, ...)
  three/                 React Three Fiber hero scene + client-only wrapper
  ui/                    Reusable primitives: glass card, magnetic button,
                        animated counter, section heading, marquee, cursor

lib/
  site-config.ts        ALL editable content lives here: copy, services,
                        stats, portfolio items, testimonials, FAQs, contact
                        details. Edit this file first for any content change.
  utils.ts               cn() class-merging helper
```

## Before going live

1. **Contact form is not wired to a backend yet.** `components/sections/contact.tsx`
   currently simulates a submission. Wire the `handleSubmit` function to either:
   - A Next.js API route (`app/api/contact/route.ts`) that sends an email via
     Resend/SendGrid, or
   - A zero-backend form service like [Web3Forms](https://web3forms.com) — drop
     in an access key and POST the form data directly from the client.
2. **Replace placeholder content.** All copy, stats, portfolio case studies and
   testimonials in `lib/site-config.ts` are illustrative — swap in real client
   results before publishing.
3. **Swap the map embed.** The Google Maps iframe in `contact.tsx` points at a
   generic Patna embed URL — replace `mapEmbedSrc` in `site-config.ts` with your
   exact studio location.
4. **Update `siteConfig.url`** in `site-config.ts` to your real production
   domain before deploying (it feeds metadata, Open Graph tags, the sitemap and
   structured data).
5. **Social links** (`siteConfig.social`) currently point at placeholder
   homepages — update with real profile URLs.

## Notes

- The contact form's business-type `<select>` and native `<textarea>`/`<input>`
  elements are intentionally framework-free (no `<form>` `action`/native submit)
  per the brief's constraint against native form posts — submission is handled
  entirely in JS via `onSubmit`.
- Reduced-motion is respected throughout: Lenis smooth scroll, the custom
  cursor, and most Framer Motion animations disable themselves when
  `prefers-reduced-motion: reduce` is set.
- The custom cursor and 3D tilt effects are automatically disabled on
  touch/coarse-pointer devices.
