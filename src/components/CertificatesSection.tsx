"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Award,
  BookOpenCheck,
  Clock,
  ExternalLink,
  FileText,
  ShieldCheck,
  X,
} from "lucide-react";
import {
  COMPLETED_CERTIFICATES,
  ONGOING_TRAINING,
  type CertificateRecord,
} from "@/data/certificates";
import { SectionHeader } from "@/components/SectionHeader";

export function CertificatesSection() {
  const [selectedCert, setSelectedCert] = useState<CertificateRecord | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert]);

  return (
    <section
      id="certificates"
      className="relative border-t border-portfolio-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Credentials & Professional Training"
          title="Certifications & Ongoing Coursework"
          subtitle="Clearly separated between verified completed credentials and active professional training programs — powered by a centralized registry ready for future certificate uploads."
        />

        {/* 1. Currently Learning (Active Ongoing Training from CV) */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-portfolio-sky" />
            <h3 className="font-heading text-xl font-bold text-portfolio-text">
              Currently Learning
            </h3>
            <span className="rounded-full border border-portfolio-sky/35 bg-portfolio-sky/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-portfolio-sky">
              {ONGOING_TRAINING.length} Active Programs
            </span>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {ONGOING_TRAINING.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.38,
                  delay: prefersReducedMotion ? 0 : idx * 0.06,
                }}
                className="surface-card flex flex-col justify-between rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:border-portfolio-primary/55"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-portfolio-border bg-portfolio-bg/70 px-3 py-1 text-[11px] font-semibold text-portfolio-lavender">
                      {item.provider}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300">
                      <Clock className="h-3 w-3" />
                      In Progress
                    </span>
                  </div>

                  <h4 className="mt-4 font-heading text-lg font-bold text-portfolio-text">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs font-medium text-portfolio-sky">
                    {item.category}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-portfolio-muted">
                    {item.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.topics.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-portfolio-border/80 bg-portfolio-bg/50 px-2.5 py-1 text-[11px] text-portfolio-text/90"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-portfolio-border/70 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    className="text-xs font-semibold text-portfolio-lavender transition hover:text-portfolio-text"
                  >
                    View Syllabus Overview →
                  </button>

                  {item.courseUrl && (
                    <a
                      href={item.courseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-portfolio-muted transition hover:text-portfolio-text"
                    >
                      <span>Provider</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* 2. Completed Certifications Section */}
        <div className="mt-14">
          <div className="flex items-center gap-2.5">
            <Award className="h-5 w-5 text-portfolio-lavender" />
            <h3 className="font-heading text-xl font-bold text-portfolio-text">
              Completed Certifications
            </h3>
          </div>

          {COMPLETED_CERTIFICATES.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {COMPLETED_CERTIFICATES.map((cert) => (
                <article
                  key={cert.id}
                  onClick={() => setSelectedCert(cert)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedCert(cert);
                    }
                  }}
                  className="surface-card cursor-pointer overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-1 hover:border-portfolio-primary/55"
                >
                  {cert.imageUrl && (
                    <div className="aspect-video w-full overflow-hidden border-b border-portfolio-border bg-portfolio-bg">
                      <img
                        src={cert.imageUrl}
                        alt={cert.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-portfolio-lavender">
                        {cert.provider}
                      </span>
                      {cert.date && (
                        <span className="font-mono text-portfolio-muted">{cert.date}</span>
                      )}
                    </div>
                    <h4 className="mt-2 font-heading text-lg font-bold text-portfolio-text">
                      {cert.title}
                    </h4>
                    <p className="mt-2 text-sm text-portfolio-muted">{cert.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-5 rounded-2xl border border-dashed border-portfolio-border bg-portfolio-secondary/50 p-6 sm:p-7">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-portfolio-text sm:text-base">
                      Verified Certificate Gallery Ready
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                      Ongoing training programs at Harvard University (CS50 Cybersecurity), Arena Web Security, and Unique IT are actively in progress and intentionally listed above until official completion credentials are issued.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Certificate / Training Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060913]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-2xl border border-portfolio-border bg-portfolio-secondary p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-portfolio-primary/20 px-3 py-0.5 text-xs font-semibold text-portfolio-lavender">
                    {selectedCert.status === "completed"
                      ? "Completed Certification"
                      : "Currently Learning (Ongoing)"}
                  </span>
                  <h3
                    id="cert-modal-title"
                    className="mt-2 font-heading text-xl font-bold text-portfolio-text"
                  >
                    {selectedCert.title}
                  </h3>
                  <p className="text-sm text-portfolio-sky">{selectedCert.provider}</p>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-portfolio-border bg-portfolio-card text-portfolio-muted hover:text-portfolio-text"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedCert.imageUrl && (
                <div className="mt-4 overflow-hidden rounded-xl border border-portfolio-border bg-portfolio-bg">
                  <img
                    src={selectedCert.imageUrl}
                    alt={selectedCert.title}
                    className="h-auto w-full object-contain"
                  />
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-portfolio-muted">
                {selectedCert.summary}
              </p>

              {selectedCert.credentialId && (
                <p className="mt-3 font-mono text-xs text-portfolio-muted">
                  Credential ID:{" "}
                  <span className="text-portfolio-text">{selectedCert.credentialId}</span>
                </p>
              )}

              <div className="mt-4 flex flex-wrap gap-1.5">
                {selectedCert.topics.map((topic) => (
                  <span
                    key={topic}
                    className="rounded-md border border-portfolio-border bg-portfolio-bg px-2.5 py-1 text-xs text-portfolio-text"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-2.5 border-t border-portfolio-border pt-4">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-portfolio-border bg-portfolio-card px-4 py-2 text-xs font-semibold text-portfolio-text"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>Open Certificate PDF</span>
                  </a>
                )}
                {(selectedCert.verificationUrl || selectedCert.courseUrl) && (
                  <a
                    href={selectedCert.verificationUrl ?? selectedCert.courseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky px-4 py-2 text-xs font-semibold text-white"
                  >
                    <span>
                      {selectedCert.verificationUrl
                        ? "Verify Credential"
                        : "Visit Program Page"}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
