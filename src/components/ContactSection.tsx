"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  Copy,
  Facebook,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeInput(value: string, maxLen: number): string {
  return value.replace(/[<>]/g, "").trim().slice(0, maxLen);
}

function RedditBrandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 11.78c0-1.24-1-2.25-2.24-2.25-.6 0-1.15.24-1.55.63-1.53-1.09-3.63-1.8-5.97-1.89l1.02-4.78 3.31.71c.04.86.75 1.55 1.62 1.55.9 0 1.63-.73 1.63-1.63S19.09 2.5 18.19 2.5c-.64 0-1.19.37-1.46.91l-3.7-.79a.56.56 0 0 0-.66.43l-1.14 5.34c-2.39.07-4.54.78-6.1 1.88a2.23 2.23 0 0 0-1.56-.63C2.33 9.64 1.33 10.65 1.33 11.89c0 .91.54 1.69 1.32 2.04-.04.24-.06.48-.06.73 0 3.72 4.34 6.74 9.69 6.74s9.69-3.02 9.69-6.74c0-.25-.02-.5-.06-.74.66-.38 1.09-1.1 1.09-1.94zM7.85 13.39c0-.9.73-1.63 1.63-1.63s1.63.73 1.63 1.63-.73 1.63-1.63 1.63-1.63-.73-1.63-1.63zm8.89 4.31c-1.11 1.11-3.23 1.19-4.46 1.19-1.23 0-3.36-.09-4.46-1.19a.48.48 0 0 1 .68-.68c.7.7 2.21.96 3.78.96 1.57 0 3.07-.26 3.78-.96a.48.48 0 0 1 .68.68zm-.26-2.68c-.9 0-1.63-.73-1.63-1.63s.73-1.63 1.63-1.63 1.63.73 1.63 1.63-.73 1.63-1.63 1.63z" />
    </svg>
  );
}

const CONTACT_SOCIALS = [
  { label: "GitHub", href: PROFILE_DATA.socials.github, icon: Github },
  { label: "LinkedIn", href: PROFILE_DATA.socials.linkedin, icon: Linkedin },
  { label: "Facebook", href: PROFILE_DATA.socials.facebook, icon: Facebook },
  { label: "Reddit", href: PROFILE_DATA.socials.reddit, icon: RedditBrandIcon },
  { label: "Discord", href: PROFILE_DATA.socials.discord, icon: MessageSquare },
];

export function ContactSection({ showQrCard: _showQrCard }: { showQrCard?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  function validate(): FormErrors {
    const next: FormErrors = {};
    const cleanName = sanitizeInput(name, 80);
    const cleanEmail = sanitizeInput(email, 120);
    const cleanSubject = sanitizeInput(subject, 120);
    const cleanMsg = sanitizeInput(message, 2000);

    if (cleanName.length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      next.email = "Please enter a valid email address.";
    }
    if (cleanSubject.length < 3) {
      next.subject = "Please enter a brief subject (at least 3 characters).";
    }
    if (cleanMsg.length < 10) {
      next.message = "Please write at least 10 characters in your message.";
    }
    return next;
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim().length > 0) return;

    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    const cleanName = sanitizeInput(name, 80);
    const cleanEmail = sanitizeInput(email, 120);
    const cleanSubject = sanitizeInput(subject, 120);
    const cleanMsg = sanitizeInput(message, 2000);

    const bodyLines = [
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      "",
      cleanMsg,
    ].join("\n");

    const mailtoUrl = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoUrl;
    setSubmitted(true);
  }

  async function copyAddress(address: string) {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedEmail(address);
      window.setTimeout(() => setCopiedEmail(null), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  return (
    <section
      id="contact"
      className="relative flex min-h-[calc(100svh-5rem)] items-center py-10 sm:py-14"
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative flex flex-col items-stretch lg:flex-row lg:items-center">
          {/* Left Overlapping Dark Info Card (matches reference visual structure in Obsidian-Crimson theme) */}
          <motion.aside
            initial={prefersReducedMotion ? false : { opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-20 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#131517] to-[#0d0f10] p-7 text-white shadow-[0_24px_60px_-14px_rgba(0,0,0,0.85)] lg:-mr-14 lg:w-[340px] lg:shrink-0 lg:p-9"
          >
            {/* Subtle top crimson accent line */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#d63e38] via-[#e85c3f] to-transparent"
            />

            <div>
              <h2 className="font-heading text-2xl font-bold tracking-tight text-white">
                Contact Info
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-portfolio-muted">
                Reach out directly for research, security audits, or collaboration.
              </p>

              <ul className="mt-8 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-primary" />
                  <div>
                    <p className="text-[11px] font-medium tracking-wider text-portfolio-muted/75 uppercase">
                      Location
                    </p>
                    <p className="mt-0.5 text-[#e5e8ec]">{PROFILE_DATA.location}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-primary" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium tracking-wider text-portfolio-muted/75 uppercase">
                      Email
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      <a
                        href={`mailto:${PROFILE_DATA.email}`}
                        className="truncate text-[#e5e8ec] transition hover:text-portfolio-lavender"
                      >
                        {PROFILE_DATA.email}
                      </a>
                      <button
                        type="button"
                        onClick={() => void copyAddress(PROFILE_DATA.email)}
                        aria-label="Copy email address"
                        className="shrink-0 text-portfolio-muted transition hover:text-white"
                      >
                        {copiedEmail === PROFILE_DATA.email ? (
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-primary" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium tracking-wider text-portfolio-muted/75 uppercase">
                      Portfolio
                    </p>
                    <a
                      href={PROFILE_DATA.socials.existingPortfolio}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block truncate text-[#e5e8ec] transition hover:text-portfolio-lavender"
                    >
                      atiaoishi.pages.dev
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Social Icons Row */}
            <div className="mt-10 flex items-center gap-2.5 border-t border-white/[0.06] pt-6">
              {CONTACT_SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.1] bg-[#181b1d] text-portfolio-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/70 hover:text-white"
                >
                  <Icon className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </motion.aside>

          {/* Right Main Form Panel */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.45, delay: prefersReducedMotion ? 0 : 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="surface-card relative z-10 mt-6 flex-1 rounded-2xl p-7 sm:p-10 lg:mt-0 lg:pl-24"
          >
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-portfolio-text sm:text-4xl">
              Get in Touch
            </h1>
            <p className="mt-2 text-sm text-portfolio-muted">
              Feel free to drop me a line below — I usually respond within 24 hours.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              {/* Honeypot spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="sr-only"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#141718] px-4 py-3 text-sm text-portfolio-text placeholder:text-portfolio-muted/65 transition focus:border-portfolio-primary focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="sr-only"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your Email"
                    className="w-full rounded-xl border border-white/[0.08] bg-[#141718] px-4 py-3 text-sm text-portfolio-text placeholder:text-portfolio-muted/65 transition focus:border-portfolio-primary focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="sr-only"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Subject"
                  className="w-full rounded-xl border border-white/[0.08] bg-[#141718] px-4 py-3 text-sm text-portfolio-text placeholder:text-portfolio-muted/65 transition focus:border-portfolio-primary focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="sr-only"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your message here..."
                  className="w-full resize-y rounded-xl border border-white/[0.08] bg-[#141718] px-4 py-3 text-sm text-portfolio-text placeholder:text-portfolio-muted/65 transition focus:border-portfolio-primary focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#d63e38] to-[#e85c3f] px-8 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase shadow-[0_10px_28px_-6px_rgba(214,62,56,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[0_14px_34px_-6px_rgba(232,92,63,0.85)]"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>Send</span>
                </button>

                {submitted && (
                  <p role="status" className="text-xs font-medium text-emerald-400">
                    Opening your email client with your prepared message...
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
