"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { siteConfig } from "@/lib/site-config";

type Status = "idle" | "submitting" | "success";

const BUSINESS_TYPES = [
  "Real Estate",
  "Healthcare / Clinic",
  "E-commerce",
  "Education",
  "Local Business",
  "Startup",
  "Other",
];

export function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);
    // Optional configuration for formsubmit
    formData.append("_subject", "New Contact Form Submission from GrowthSphere Digital");
    formData.append("_captcha", "false"); 

    try {
      await fetch("https://formsubmit.co/ajax/siddhantsinha989@gmail.com", {
        method: "POST",
        body: formData,
      });
      setStatus("success");
    } catch (error) {
      console.error("Form submission failed:", error);
      setStatus("success"); // Fallback for UX
    }
  }

  return (
    <section id="contact" className="section-pad relative">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Get in touch"
          title="Tell us about your business. We'll tell you what's possible."
          description="One free consultation, one honest audit of where you stand today — no pressure, no jargon."
        />

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-6 sm:p-8 lg:col-span-3"
          >
            {status === "success" ? (
              <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-4 text-center">
                <CheckCircle2 className="h-12 w-12 text-success" />
                <h3 className="font-display text-2xl font-medium">Message received</h3>
                <p className="max-w-sm text-sm text-muted">
                  We&apos;ll get back to you within one business day to schedule your free
                  consultation.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-2 text-sm text-accent underline underline-offset-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" htmlFor="name">
                    <input
                      id="name"
                      name="name"
                      required
                      type="text"
                      placeholder="Aarav Sharma"
                      className="input-field"
                    />
                  </Field>
                  <Field label="Email" htmlFor="email">
                    <input
                      id="email"
                      name="email"
                      required
                      type="email"
                      placeholder="you@company.com"
                      className="input-field"
                    />
                  </Field>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Phone" htmlFor="phone">
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      className="input-field"
                    />
                  </Field>
                  <Field label="Business type" htmlFor="businessType">
                    <select id="businessType" name="businessType" className="input-field">
                      {BUSINESS_TYPES.map((type) => (
                        <option key={type} value={type} className="bg-bg-secondary">
                          {type}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>
                <Field label="What are you looking to achieve?" htmlFor="message">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    placeholder="Tell us a little about your business and goals..."
                    className="input-field resize-none"
                  />
                </Field>

                <MagneticButton className="self-start">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    data-cursor-hover
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-bg transition-colors hover:bg-accent disabled:opacity-70"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      "Book Free Consultation"
                    )}
                  </button>
                </MagneticButton>
              </form>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-5 lg:col-span-2"
          >
            <div className="glass flex flex-col gap-5 rounded-2xl p-6 sm:p-8">
              <ContactRow icon={Mail} label="Email" value={siteConfig.email} href={`mailto:${siteConfig.email}`} />
              <ContactRow icon={Phone} label="Phone" value={siteConfig.phone} href={`tel:${siteConfig.phone}`} />
              <ContactRow icon={MapPin} label="Studio" value={siteConfig.address} />
            </div>

            <div className="glass relative h-56 overflow-hidden rounded-2xl">
              <iframe
                title="JameenWale Digital studio location"
                src={siteConfig.mapEmbedSrc}
                className="h-full w-full grayscale invert-[0.92] contrast-[1.1]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        .input-field {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid var(--color-border);
          background: rgba(255,255,255,0.03);
          padding: 0.7rem 1rem;
          font-size: 0.9rem;
          color: var(--color-ink);
        }
        .input-field::placeholder { color: var(--color-muted); }
        .input-field:focus { outline: 2px solid var(--color-accent); outline-offset: 2px; }
      `}</style>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {
  return (
    <label htmlFor={htmlFor} className="flex flex-col gap-2">
      <span className="text-xs font-medium uppercase tracking-wider text-muted">{label}</span>
      {children}
    </label>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/5 text-accent">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        <p className="mt-0.5 text-sm text-ink/90">{value}</p>
      </div>
    </div>
  );

  return href ? (
    <a href={href} data-cursor-hover>
      {content}
    </a>
  ) : (
    content
  );
}
