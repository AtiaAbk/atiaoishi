"use client";

import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ExternalLink,
  Eye,
  GitFork,
  Github,
  Images,
  Star,
  Users,
} from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS_DATA } from "@/data/projects";
import type {
  GitHubLiveRepoStats,
  ProjectCategory,
  ProjectItem,
} from "@/types/portfolio";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectModal } from "@/components/ProjectModal";

interface ProjectsSectionProps {
  liveRepos: Record<string, GitHubLiveRepoStats>;
}

function formatUpdatedMonth(iso?: string): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ProjectsSection({ liveRepos }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const enrichedProjects = useMemo(() => {
    return [...PROJECTS_DATA]
      .sort((a, b) => a.priorityOrder - b.priorityOrder)
      .map((p) => {
        const live = liveRepos[p.repoName];
        return {
          ...p,
          stars: live ? live.stargazers_count : p.stars,
          forks: live ? live.forks_count : p.forks,
          updatedAt: live?.pushed_at || live?.updated_at || p.updatedAt,
        };
      });
  }, [liveRepos]);

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return enrichedProjects;
    return enrichedProjects.filter((p) => p.category === selectedCategory);
  }, [enrichedProjects, selectedCategory]);

  const featuredProjects = filtered.filter((p) => p.featured);
  const regularProjects = filtered.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative pt-8 pb-16 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Projects"
            title="Featured Projects"
          />

          <a
            href="https://github.com/AtiaAbk?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="solid-pill-btn inline-flex shrink-0 items-center gap-2 self-start rounded-full px-4 py-2.5 text-xs font-semibold sm:text-sm lg:self-auto"
          >
            <Github className="h-4 w-4 text-portfolio-lavender" />
            <span>Browse All GitHub Repositories</span>
            <ExternalLink className="h-3.5 w-3.5 text-portfolio-muted" />
          </a>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? "bg-portfolio-primary text-white shadow-[0_12px_26px_-6px_rgba(214,62,56,0.78)] hover:-translate-y-0.5"
                    : "bg-[#1c2023] text-portfolio-muted shadow-[0_10px_22px_-6px_rgba(0,0,0,0.82)] hover:-translate-y-0.5 hover:bg-[#262b2f] hover:text-white hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.9),0_0_20px_-6px_rgba(214,62,56,0.45)]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Featured Flagship Projects (2-Column Large Cards) */}
        {featuredProjects.length > 0 && (
          <div className="mt-10 grid gap-7 lg:grid-cols-2">
            {featuredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured
                index={idx}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>
        )}

        {/* Secondary Selected Projects (3-Column Clean Grid) */}
        {regularProjects.length > 0 && (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                featured={false}
                index={idx}
                prefersReducedMotion={Boolean(prefersReducedMotion)}
                onOpen={() => setActiveProject(project)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Project Detail & Multi-Image Gallery Modal */}
      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}

interface ProjectCardProps {
  project: ProjectItem;
  featured: boolean;
  index: number;
  prefersReducedMotion: boolean;
  onOpen: () => void;
}

function ProjectCard({
  project,
  featured,
  index,
  prefersReducedMotion,
  onOpen,
}: ProjectCardProps) {
  const updatedLabel = formatUpdatedMonth(project.updatedAt);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.4,
        delay: prefersReducedMotion ? 0 : Math.min(index * 0.06, 0.24),
        ease: "easeOut",
      }}
      className="surface-card group flex flex-col overflow-hidden rounded-2xl transition duration-300 hover:-translate-y-1.5"
    >
      {/* 16:9 Consistent Thumbnail Container */}
      <div
        onClick={onOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        aria-label={`Inspect details and gallery for ${project.title}`}
        className="relative aspect-video w-full cursor-pointer overflow-hidden bg-portfolio-bg shadow-[0_16px_30px_-14px_rgba(0,0,0,0.88)]"
      >
        {project.thumbnail.videoSrc ? (
          <video
            src={project.thumbnail.videoSrc}
            poster={project.thumbnail.src}
            autoPlay
            loop
            muted
            playsInline
            aria-label={project.thumbnail.alt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
        ) : (
          <img
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-portfolio-secondary/90 via-transparent to-transparent opacity-85" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#131618]/90 px-3 py-1 text-[11px] font-semibold text-portfolio-lavender shadow-[0_8px_20px_-4px_rgba(0,0,0,0.85)] backdrop-blur-sm">
            {project.category}
          </span>

          <div className="flex items-center gap-1.5">
            {project.isTeamProject && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#131618]/90 px-2.5 py-1 text-[11px] font-semibold text-portfolio-sky shadow-[0_8px_20px_-4px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                <Users className="h-3 w-3" />
                Team Project
              </span>
            )}
            {project.gallery.length > 1 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#131618]/90 px-2.5 py-1 text-[11px] font-medium text-portfolio-text shadow-[0_8px_20px_-4px_rgba(0,0,0,0.85)] backdrop-blur-sm">
                <Images className="h-3 w-3 text-portfolio-lavender" />
                {project.gallery.length}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Metadata Overlay */}
        <div className="absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-xs text-portfolio-text/90">
          <div className="flex items-center gap-3">
            {project.stars > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                {project.stars}
              </span>
            )}
            {project.forks > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px]">
                <GitFork className="h-3.5 w-3.5 text-portfolio-lavender" />
                {project.forks}
              </span>
            )}
          </div>
          {updatedLabel && (
            <span className="font-mono text-[11px] text-portfolio-muted">
              Updated {updatedLabel}
            </span>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className={`flex flex-1 flex-col justify-between ${featured ? "p-6 sm:p-7" : "p-5 sm:p-6"}`}>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              className={`font-heading font-bold text-portfolio-text transition-colors group-hover:text-portfolio-lavender ${
                featured ? "text-xl sm:text-2xl" : "text-lg"
              }`}
            >
              {project.title}
            </h3>
          </div>

          {/* Team Contribution Callout (especially clear for ALAM-CAFE) */}
          {project.roleBadge && (
            <p className="mt-1.5 text-xs font-semibold text-portfolio-sky">
              {project.roleBadge}
            </p>
          )}

          <p className="mt-2.5 text-sm leading-relaxed text-portfolio-muted">
            {project.oneLineSummary}
          </p>

          {/* Technology Stack Pills */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, featured ? 7 : 5).map((tech) => (
              <span
                key={tech}
                className="rounded-lg bg-[#141719] px-2.5 py-1 font-mono text-[11px] text-portfolio-text/90 shadow-[0_6px_14px_-4px_rgba(0,0,0,0.78)]"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > (featured ? 7 : 5) && (
              <span className="rounded-lg bg-[#141719]/80 px-2 py-1 font-mono text-[11px] text-portfolio-muted shadow-[0_6px_14px_-4px_rgba(0,0,0,0.72)]">
                +{project.technologies.length - (featured ? 7 : 5)}
              </span>
            )}
          </div>
        </div>

        {/* Action Row */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2.5 pt-2">
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#2a191a] px-4 py-2 text-xs font-semibold text-white shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-primary hover:shadow-[0_14px_28px_-6px_rgba(214,62,56,0.72)]"
          >
            <Eye className="h-3.5 w-3.5 text-portfolio-lavender" />
            <span>Details &amp; Gallery</span>
          </button>

          <div className="flex items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#261b19] px-3.5 py-2 text-xs font-semibold text-[#ff9f88] shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-portfolio-sky hover:text-white hover:shadow-[0_14px_28px_-6px_rgba(232,92,63,0.68)]"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#15181b] px-3.5 py-2 text-xs font-semibold text-portfolio-text shadow-[0_10px_22px_-6px_rgba(0,0,0,0.85)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#24292e] hover:text-white hover:shadow-[0_14px_28px_-6px_rgba(0,0,0,0.92),0_0_20px_-6px_rgba(214,62,56,0.45)]"
            >
              <Github className="h-3.5 w-3.5" />
              <span>Code</span>
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
