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
      className="relative py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Training"
          title="Certificates & Ongoing Learning"
        />

        {/* 1. Currently Learning (Active Ongoing Training from CV) */}
        <div className="mt-12">
          <div className="flex items-center gap-2.5">
            <BookOpenCheck className="h-5 w-5 text-portfolio-sky" />
            <h3 className="font-heading text-xl font-bold text-portfolio-text">
              Currently Learning
            </h3>
            <span className="rounded-full bg-[#241b19] px-3 py-0.5 font-mono text-xs font-semibold text-portfolio-sky shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)]">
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
                className="surface-card flex flex-col justify-between rounded-2xl p-6 transition duration-200 hover:-translate-y-1.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#141719] px-3 py-1 text-[11px] font-semibold text-portfolio-lavender shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)]">
                      {item.provider}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-300 shadow-sm">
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
                        className="rounded-lg bg-[#141719] px-2.5 py-1 text-[11px] text-portfolio-text/90 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    className="rounded-xl bg-[#2a191a] px-3.5 py-2 text-xs font-semibold text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:shadow-[0_12px_24px_-6px_rgba(214,62,56,0.7)]"
                  >
                    View Syllabus →
                  </button>

                  {item.courseUrl && (
                    <a
                      href={item.courseUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-[#15181b] px-3 py-2 text-xs font-semibold text-portfolio-muted shadow-[0_8px_18px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24292e] hover:text-white"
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
                  className="surface-card cursor-pointer overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-1.5"
                >
                  {cert.imageUrl && (
                    <div className="aspect-video w-full overflow-hidden bg-portfolio-bg shadow-[0_12px_26px_-10px_rgba(0,0,0,0.85)]">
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
            <div className="surface-card mt-5 rounded-2xl p-6 sm:p-7">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#26191a] text-portfolio-lavender shadow-[0_8px_18px_-4px_rgba(0,0,0,0.82)]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-heading text-sm font-bold text-portfolio-text sm:text-base">
                      Verified Certificate Gallery Ready
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                      Ongoing courses are listed under Currently Learning until official completion certificates are issued.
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card w-full max-w-lg rounded-2xl p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2a191a] px-3 py-0.5 text-xs font-semibold text-portfolio-lavender shadow-sm">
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
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#15181b] text-portfolio-muted shadow-[0_8px_18px_-4px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedCert.imageUrl && (
                <div className="mt-4 overflow-hidden rounded-xl bg-[#131618] shadow-[0_14px_30px_-10px_rgba(0,0,0,0.88)]">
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
                    className="rounded-lg bg-[#141719] px-2.5 py-1 text-xs text-portfolio-text shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)]"
                  >
                    {topic}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-2.5 pt-2">
                {selectedCert.pdfUrl && (
                  <a
                    href={selectedCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="solid-pill-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky px-4 py-2 text-xs font-semibold text-white shadow-[0_12px_26px_-6px_rgba(214,62,56,0.75)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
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
