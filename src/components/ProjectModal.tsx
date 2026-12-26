"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Info,
  Layers,
  Users,
  X,
} from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveSlide(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight" && project.gallery.length > 1) {
        setActiveSlide((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === "ArrowLeft" && project.gallery.length > 1) {
        setActiveSlide(
          (prev) => (prev - 1 + project.gallery.length) % project.gallery.length
        );
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  const totalBytes = project
    ? Object.values(project.languageBreakdown).reduce((acc, v) => acc + v, 0)
    : 0;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-portfolio-secondary shadow-[0_28px_80px_-16px_rgba(0,0,0,0.95)]"
          >
            {/* Sticky Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between bg-portfolio-secondary/95 px-5 py-4 shadow-[0_14px_30px_-12px_rgba(0,0,0,0.88)] backdrop-blur-md sm:px-7">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[#29191a] px-3 py-0.5 text-xs font-semibold text-portfolio-lavender shadow-sm">
                    {project.category}
                  </span>
                  {project.isTeamProject && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#261b19] px-3 py-0.5 text-xs font-semibold text-portfolio-sky shadow-sm">
                      <Users className="h-3 w-3" />
                      Team Project
                    </span>
                  )}
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-heading text-lg font-bold text-portfolio-text sm:text-2xl"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#181c1f] text-portfolio-muted shadow-[0_8px_20px_-4px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              {/* Interactive Authentic Gallery Viewer */}
              <div className="overflow-hidden rounded-xl bg-[#131618] shadow-[0_18px_38px_-12px_rgba(0,0,0,0.9)]">
                <div className="relative aspect-video w-full">
                  <img
                    src={project.gallery[activeSlide]?.src ?? project.thumbnail.src}
                    alt={project.gallery[activeSlide]?.alt ?? project.thumbnail.alt}
                    className="h-full w-full object-contain"
                  />

                  {project.gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (prev) =>
                              (prev - 1 + project.gallery.length) %
                              project.gallery.length
                          )
                        }
                        aria-label="Previous screenshot"
                        className="absolute top-1/2 left-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#181c1f]/90 text-portfolio-text shadow-[0_10px_22px_-4px_rgba(0,0,0,0.88)] transition-all duration-200 hover:scale-105 hover:bg-portfolio-primary hover:text-white"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (prev) => (prev + 1) % project.gallery.length
                          )
                        }
                        aria-label="Next screenshot"
                        className="absolute top-1/2 right-3 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#181c1f]/90 text-portfolio-text shadow-[0_10px_22px_-4px_rgba(0,0,0,0.88)] transition-all duration-200 hover:scale-105 hover:bg-portfolio-primary hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>

                {/* Caption & Thumbnail Strip */}
                <div className="bg-[#171b1e] px-4 py-3 shadow-[0_-10px_24px_-12px_rgba(0,0,0,0.82)]">
                  <p className="text-xs text-portfolio-muted">
                    {project.gallery[activeSlide]?.caption ?? project.thumbnail.caption}
                  </p>

                  {project.gallery.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                      {project.gallery.map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`View image ${idx + 1}`}
                          className={`relative h-14 w-24 shrink-0 overflow-hidden rounded-lg transition-all duration-200 ${
                            idx === activeSlide
                              ? "ring-2 ring-portfolio-primary shadow-[0_8px_20px_-4px_rgba(214,62,56,0.65)]"
                              : "opacity-65 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.8)] hover:opacity-100"
                          }`}
                        >
                          <img
                            src={img.src}
                            alt={img.alt}
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Team Contribution Highlight */}
              {project.contributionHighlight && (
                <div className="mt-5 rounded-xl bg-[#221818] p-4 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]">
                  <p className="text-xs font-bold tracking-wider text-portfolio-sky uppercase">
                    Verified Role &amp; Contribution
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-portfolio-text">
                    {project.contributionHighlight}
                  </p>
                </div>
              )}

              {/* Repository Verification Note (when applicable) */}
              {project.verificationNote && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#14171a] p-3.5 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.82)]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-lavender" />
                  <p className="text-xs leading-relaxed text-portfolio-muted">
                    {project.verificationNote}
                  </p>
                </div>
              )}

              {/* Detailed Description */}
              <div className="mt-6">
                <h3 className="font-heading text-base font-bold text-portfolio-text">
                  Project Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-portfolio-muted sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Verified Key Features */}
              <div className="mt-6">
                <h3 className="font-heading text-base font-bold text-portfolio-text">
                  Key Verified Capabilities
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 rounded-xl bg-[#16191c] p-3 text-xs leading-relaxed text-portfolio-text/95 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.8)] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-portfolio-sky" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technology Stack & Language Breakdown */}
              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-[#16191c] p-4 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]">
                  <h4 className="flex items-center gap-1.5 font-heading text-sm font-bold text-portfolio-text">
                    <Layers className="h-4 w-4 text-portfolio-lavender" />
                    Technology Stack
                  </h4>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#121417] px-2.5 py-1 font-mono text-xs text-portfolio-text shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-[#16191c] p-4 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.85)]">
                  <h4 className="font-heading text-sm font-bold text-portfolio-text">
                    Repository Language Distribution
                  </h4>
                  <div className="mt-3 space-y-2">
                    {Object.entries(project.languageBreakdown).map(([lang, bytes]) => {
                      const pct =
                        totalBytes > 0
                          ? Math.max(0.5, Math.round((bytes / totalBytes) * 1000) / 10)
                          : 100;
                      return (
                        <div key={lang}>
                          <div className="flex justify-between text-xs">
                            <span className="font-medium text-portfolio-text">{lang}</span>
                            <span className="font-mono text-portfolio-muted">{pct}%</span>
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-portfolio-bg">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky"
                              style={{ width: `${Math.min(100, pct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Implementation Notes */}
              {project.implementationDetails.length > 0 && (
                <div className="mt-5 rounded-xl bg-[#14171a] p-4 shadow-[0_10px_24px_-8px_rgba(0,0,0,0.82)]">
                  <h4 className="font-heading text-xs font-bold tracking-wider text-portfolio-muted uppercase">
                    Implementation Highlights
                  </h4>
                  <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                    {project.implementationDetails.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Footer Links */}
              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-sky px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_30px_-6px_rgba(214,62,56,0.72)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <span>Open Live Application</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="solid-pill-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <Github className="h-4 w-4" />
                  <span>View Repository on GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
