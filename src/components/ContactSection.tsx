"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { PROFILE_DATA } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";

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

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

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

    const mailtoHref = `mailto:${PROFILE_DATA.email}?subject=${encodeURIComponent(
      `[Portfolio] ${cleanSubject}`
    )}&body=${encodeURIComponent(bodyLines)}`;

    window.location.href = mailtoHref;
    setSubmitted(true);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE_DATA.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section
      id="contact"
      className="relative border-t border-portfolio-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let's Collaborate on Meaningful Engineering"
          subtitle="Open to software engineering internships, AI and computer vision research collaborations, and defensive security discussions."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Direct Channels Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Direct Contact Channels
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-portfolio-muted">
                Reach out directly via email or connect through GitHub and LinkedIn.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email */}
                <div className="rounded-xl border border-portfolio-border bg-portfolio-bg/65 p-4">
                  <p className="text-xs font-semibold tracking-wider text-portfolio-muted uppercase">
                    Email
                  </p>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <a
                      href={`mailto:${PROFILE_DATA.email}`}
                      className="inline-flex items-center gap-2 truncate text-sm font-semibold text-portfolio-text hover:text-portfolio-lavender"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-portfolio-lavender" />
                      <span className="truncate">{PROFILE_DATA.email}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-portfolio-border bg-portfolio-card px-2.5 py-1 text-xs text-portfolio-muted transition hover:text-portfolio-text"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* GitHub */}
                <a
                  href={PROFILE_DATA.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-portfolio-border bg-portfolio-bg/65 p-4 transition hover:border-portfolio-primary/55"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-portfolio-lavender" />
                    <div>
                      <p className="text-xs font-semibold text-portfolio-muted uppercase">
                        GitHub
                      </p>
                      <p className="text-sm font-semibold text-portfolio-text">
                        github.com/AtiaAbk
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-portfolio-muted" />
                </a>

                {/* LinkedIn */}
                <a
                  href={PROFILE_DATA.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-portfolio-border bg-portfolio-bg/65 p-4 transition hover:border-portfolio-primary/55"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-portfolio-sky" />
                    <div>
                      <p className="text-xs font-semibold text-portfolio-muted uppercase">
                        LinkedIn
                      </p>
                      <p className="text-sm font-semibold text-portfolio-text">
                        in/atia-sanjida-085947233
                      </p>
                    </div>
                  </div>
                  <ExternalLink className="h-4 w-4 text-portfolio-muted" />
                </a>
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2 border-t border-portfolio-border pt-5 text-xs text-portfolio-muted">
              <MapPin className="h-4 w-4 text-portfolio-sky" />
              <span>{PROFILE_DATA.location} • BAUET</span>
            </div>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.08 }}
            className="surface-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 className="font-heading text-xl font-bold text-portfolio-text">
              Send a Message
            </h3>
            <p className="mt-1 text-xs text-portfolio-muted sm:text-sm">
              Validated client-side and composed directly in your mail client to{" "}
              <span className="text-portfolio-text">{PROFILE_DATA.email}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              {/* Honeypot anti-bot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Website</label>
                <input
                  id="company-website"
                  name="website"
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
                    className="block text-xs font-semibold text-portfolio-text"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    maxLength={80}
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="mt-1.5 w-full rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-4 py-2.5 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-portfolio-text"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    maxLength={120}
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="mt-1.5 w-full rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-4 py-2.5 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-portfolio-text"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  maxLength={120}
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Research Collaboration / Software Opportunity"
                  className="mt-1.5 w-full rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-4 py-2.5 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-portfolio-text"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  maxLength={2000}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, team, or question..."
                  className="mt-1.5 w-full resize-y rounded-xl border border-portfolio-border bg-portfolio-bg/80 px-4 py-2.5 text-sm text-portfolio-text placeholder:text-portfolio-muted/60 focus:border-portfolio-primary focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-portfolio-primary via-[#6C77EA] to-portfolio-sky px-6 py-3 text-sm font-semibold text-white shadow-accent transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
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
