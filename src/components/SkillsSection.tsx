"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Bot,
  Boxes,
  BrainCircuit,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Eye,
  GitBranch,
  Github,
  Globe,
  Layers,
  Network,
  Radar,
  ScanSearch,
  Server,
  Shield,
  ShieldAlert,
  Sparkles,
  Terminal,
  Workflow,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/skills";
import { SectionHeader } from "@/components/SectionHeader";
import { FloatingServicesButton } from "@/components/FloatingServicesButton";

function TechIcon({ iconKey }: { iconKey: string }) {
  const cls =
    "h-4 w-4 shrink-0 text-portfolio-lavender transition-transform duration-200 group-hover/chip:scale-110 group-hover/chip:text-[#ff7a5c]";
  switch (iconKey) {
    case "python":
    case "c":
    case "cpp":
    case "java":
    case "typescript":
      return <Code2 className={cls} />;
    case "sql":
    case "mysql":
    case "sqlite":
      return <Database className={cls} />;
    case "vision":
    case "yolo":
    case "opencv":
      return <Eye className={cls} />;
    case "roboflow":
    case "training":
      return <BrainCircuit className={cls} />;
    case "evaluation":
    case "numpy":
    case "pandas":
    case "sklearn":
    case "streamlit":
      return <Activity className={cls} />;
    case "rag":
    case "mcp":
      return <Bot className={cls} />;
    case "n8n":
    case "automation":
      return <Workflow className={cls} />;
    case "shield":
    case "burp":
    case "acunetix":
      return <Shield className={cls} />;
    case "metasploit":
      return <ShieldAlert className={cls} />;
    case "wireshark":
    case "nmap":
      return <Radar className={cls} />;
    case "linux":
      return <Terminal className={cls} />;
    case "network":
      return <Network className={cls} />;
    case "react":
    case "nextjs":
    case "tailwind":
      return <Globe className={cls} />;
    case "django":
      return <Server className={cls} />;
    case "git":
      return <GitBranch className={cls} />;
    case "github":
      return <Github className={cls} />;
    case "docker":
      return <Container className={cls} />;
    case "firebase":
    case "supabase":
    case "cloudflare":
      return <Cloud className={cls} />;
    case "matlab":
    case "cst":
      return <Cpu className={cls} />;
    case "autocad":
      return <Wrench className={cls} />;
    case "unreal":
      return <Boxes className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

const CATEGORY_HEADER_ICON: Record<string, React.ComponentType<{ className?: string }>> = {
  programming: Code2,
  "ai-ml": BrainCircuit,
  "agentic-ai": Workflow,
  cybersecurity: Shield,
  development: Layers,
  databases: Database,
  "data-engineering": ScanSearch,
};

function SkillCategoryCard({
  category,
  idx,
  prefersReducedMotion,
}: {
  category: SkillCategory;
  idx: number;
  prefersReducedMotion: boolean;
}) {
  const HeaderIcon = CATEGORY_HEADER_ICON[category.id] ?? Layers;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : Math.min(idx * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      className={`surface-card group relative flex flex-col overflow-hidden rounded-2xl p-6 hover:-translate-y-1.5 sm:p-7 ${
        category.id === "data-engineering" ? "md:col-span-2 lg:col-span-3" : ""
      }`}
    >
      {/* Dynamic cursor-following soft crimson spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(340px circle at var(--mx, 50%) var(--my, 0%), rgba(214, 62, 56, 0.13), transparent 70%)",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#251a1a] text-portfolio-lavender shadow-[0_10px_22px_-6px_rgba(0,0,0,0.82)] transition-all duration-250 group-hover:scale-105 group-hover:bg-portfolio-primary group-hover:text-white group-hover:shadow-[0_12px_26px_-6px_rgba(214,62,56,0.65)]">
            <HeaderIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-bold tracking-tight text-portfolio-text transition-colors duration-200 group-hover:text-white">
              {category.title}
            </h3>
          </div>
        </div>

        <span className="rounded-full bg-[#15181a] px-2.5 py-1 font-mono text-[10.5px] font-semibold text-portfolio-muted shadow-[0_4px_12px_-4px_rgba(0,0,0,0.75)] transition-colors duration-200 group-hover:text-portfolio-lavender">
          {category.items.length}
        </span>
      </div>

      <div className="relative z-10 mt-5 flex flex-wrap gap-2.5">
        {category.items.map((skill) => (
          <div
            key={skill.name}
            className="group/chip inline-flex cursor-default items-center gap-2 rounded-xl bg-[#141719] px-3.5 py-2 text-xs font-medium text-portfolio-text/95 shadow-[0_8px_18px_-6px_rgba(0,0,0,0.82)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#231b1c] hover:text-white hover:shadow-[0_12px_24px_-6px_rgba(0,0,0,0.92),0_0_18px_-5px_rgba(214,62,56,0.5)]"
          >
            <TechIcon iconKey={skill.iconKey} />
            <span>{skill.name}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative pt-8 pb-16 sm:pt-10 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Skills"
            title="Technical Skills"
          />
          <FloatingServicesButton />
        </div>

        <div className="mt-11 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => (
            <SkillCategoryCard
              key={category.id}
              category={category}
              idx={idx}
              prefersReducedMotion={Boolean(prefersReducedMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
