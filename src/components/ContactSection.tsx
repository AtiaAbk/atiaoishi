"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  AtSign,
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  QrCode,
  Send,
  Share2,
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

function ChannelIcon({ id }: { id: string }) {
  const cls = "h-4 w-4 shrink-0 text-portfolio-lavender";
  switch (id) {
    case "github":
      return <Github className={cls} />;
    case "linkedin":
      return <Linkedin className="h-4 w-4 shrink-0 text-portfolio-sky" />;
    case "twitter":
      return <AtSign className={cls} />;
    case "discord":
      return <MessageSquare className="h-4 w-4 shrink-0 text-portfolio-sky" />;
    case "facebook":
      return <Share2 className={cls} />;
    case "reddit":
      return <Globe className="h-4 w-4 shrink-0 text-portfolio-sky" />;
    default:
      return <Globe className={cls} />;
  }
}

export function ContactSection({ showQrCard = true }: { showQrCard?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [copiedQrLink, setCopiedQrLink] = useState(false);
  const aboutShareUrl = `${PROFILE_DATA.socials.existingPortfolio}/about`;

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

  async function handleCopyEmail(addr: string) {
    try {
      await navigator.clipboard.writeText(addr);
      setCopiedEmail(addr);
      setTimeout(() => setCopiedEmail(null), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  async function handleCopyQrLink() {
    try {
      await navigator.clipboard.writeText(aboutShareUrl);
      setCopiedQrLink(true);
      setTimeout(() => setCopiedQrLink(false), 2200);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <section
      id="contact"
      className="relative pt-8 pb-16 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Connect"
          subtitle="Feel free to connect or collaborate on systems, Linux, and development projects!"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Complete Contact & Social Directory from AtiaAbk/AtiaAbk */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4 }}
            className="surface-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <h3 className="font-heading text-xl font-bold text-portfolio-text">
                Verified Contact Directory
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-portfolio-muted">
                Reach out directly by email or connect on any of my active platforms from{" "}
                <span className="font-mono text-xs text-portfolio-lavender">@AtiaAbk</span>.
              </p>

              {/* Primary GitHub Email + CV Email */}
              <div className="mt-5 space-y-2.5">
                {[
                  { label: "GitHub Email", addr: PROFILE_DATA.email },
                  { label: "Academic / CV Email", addr: PROFILE_DATA.cvEmail },
                ].map((item) => (
                  <div
                    key={item.addr}
                    className="rounded-xl border border-portfolio-border bg-portfolio-bg/65 p-3.5"
                  >
                    <p className="text-[11px] font-semibold tracking-wider text-portfolio-muted uppercase">
                      {item.label}
                    </p>
                    <div className="mt-1 flex items-center justify-between gap-2">
                      <a
                        href={`mailto:${item.addr}`}
                        className="inline-flex items-center gap-2 truncate text-sm font-semibold text-portfolio-text hover:text-portfolio-lavender"
                      >
                        <Mail className="h-4 w-4 shrink-0 text-portfolio-lavender" />
                        <span className="truncate">{item.addr}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyEmail(item.addr)}
                        aria-label={`Copy ${item.addr}`}
                        className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-portfolio-border bg-portfolio-card px-2.5 py-1 text-xs text-portfolio-muted transition hover:text-portfolio-text"
                      >
                        {copiedEmail === item.addr ? (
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
                ))}
              </div>

              {/* All 6 Social Channels from AtiaAbk/AtiaAbk */}
              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PROFILE_DATA.contactChannels.map((ch) => (
                  <a
                    key={ch.id}
                    href={ch.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-portfolio-border bg-portfolio-bg/60 px-3.5 py-3 transition hover:border-portfolio-primary/55 hover:bg-portfolio-bg"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <ChannelIcon id={ch.id} />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-portfolio-muted uppercase">
                          {ch.label}
                        </p>
                        <p className="truncate text-xs font-semibold text-portfolio-text">
                          {ch.handle}
                        </p>
                      </div>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-portfolio-muted" />
                  </a>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-portfolio-border pt-4 text-xs text-portfolio-muted">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-portfolio-sky" />
                {PROFILE_DATA.location} • BAUET
              </span>
              <a
                href={PROFILE_DATA.socials.foxbat}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-portfolio-lavender hover:text-portfolio-text"
              >
                Foxbat Intelligence
                <ExternalLink className="h-3 w-3" />
              </a>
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
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs text-portfolio-muted sm:text-sm">
              Validated client-side and composed directly in your mail client to{" "}
              <span className="text-portfolio-text">{PROFILE_DATA.email}</span>.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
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
                  placeholder="Research Collaboration / Internship / Security Consultation"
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
                  rows={5}
                  maxLength={2000}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, research team, or question..."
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
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-portfolio-primary via-[#df4e3b] to-portfolio-lavender px-6 py-3 text-sm font-semibold text-white shadow-accent transition duration-200 hover:-translate-y-0.5 hover:brightness-110"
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

        {/* Portable QR Code Card — Direct link to About Me section */}
        {showQrCard && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.4, delay: prefersReducedMotion ? 0 : 0.12 }}
          className="surface-card mt-8 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7"
        >
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="shrink-0 rounded-2xl border border-portfolio-primary/35 bg-white p-2.5 shadow-[0_8px_28px_-8px_rgba(214,62,56,0.42)]">
              <img
                src="/images/atia-about-qr.png"
                alt="QR code linking directly to Atia Sanjida About Me section"
                width={124}
                height={124}
                className="h-28 w-28 sm:h-32 sm:w-32"
              />
            </div>

            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-portfolio-primary/35 bg-portfolio-primary/10 px-3 py-1 text-xs font-medium text-portfolio-lavender">
                <QrCode className="h-3.5 w-3.5" />
                <span>Portable Portfolio QR</span>
              </div>
              <h3 className="mt-2.5 font-heading text-lg font-bold text-portfolio-text sm:text-xl">
                Scan to Open About Me
              </h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-portfolio-muted">
                Download and use this QR code on your CV, slides, or business card — scanning it opens the{" "}
                <span className="font-medium text-portfolio-text">About Me</span> section directly.
              </p>
              <p className="mt-2 font-mono text-xs text-portfolio-sky break-all">
                {aboutShareUrl}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 sm:shrink-0">
            <a
              href="/images/atia-about-qr.png"
              download="atia-sanjida-about-qr.png"
              className="inline-flex items-center gap-1.5 rounded-xl border border-portfolio-primary/45 bg-portfolio-primary/15 px-3.5 py-2 text-xs font-semibold text-portfolio-text transition hover:border-portfolio-primary hover:bg-portfolio-primary/25"
            >
              <Download className="h-3.5 w-3.5 text-portfolio-lavender" />
              <span>Download PNG</span>
            </a>
            <a
              href="/images/atia-about-qr.svg"
              download="atia-sanjida-about-qr.svg"
              className="inline-flex items-center gap-1.5 rounded-xl border border-portfolio-border bg-portfolio-bg/70 px-3.5 py-2 text-xs font-semibold text-portfolio-text transition hover:border-portfolio-primary/60 hover:bg-portfolio-bg"
            >
              <Download className="h-3.5 w-3.5 text-portfolio-sky" />
              <span>Download SVG</span>
            </a>
            <button
              type="button"
              onClick={handleCopyQrLink}
              className="inline-flex items-center gap-1.5 rounded-xl border border-portfolio-border bg-portfolio-bg/70 px-3.5 py-2 text-xs font-semibold text-portfolio-muted transition hover:border-portfolio-primary/60 hover:text-portfolio-text"
            >
              {copiedQrLink ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
        )}
      </div>
    </section>
  );
}
