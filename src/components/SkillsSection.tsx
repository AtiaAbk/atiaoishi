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
import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionHeader } from "@/components/SectionHeader";

function TechIcon({ iconKey }: { iconKey: string }) {
  const cls = "h-4 w-4 shrink-0 text-portfolio-lavender";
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

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative border-t border-portfolio-border/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Capabilities"
          title="Engineering & Research Stack"
          subtitle="Organized across core programming languages, computer vision, agentic AI workflows, defensive cybersecurity, full-stack development, databases, and scientific tools."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const HeaderIcon = CATEGORY_HEADER_ICON[category.id] ?? Layers;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  duration: 0.4,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.05, 0.25),
                  ease: "easeOut",
                }}
                className={`surface-card flex flex-col rounded-2xl p-6 transition duration-200 hover:-translate-y-1 hover:border-portfolio-primary/50 ${
                  category.id === "data-engineering" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-portfolio-primary/15 text-portfolio-lavender">
                    <HeaderIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-portfolio-text">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-2.5 text-xs leading-relaxed text-portfolio-muted sm:text-sm">
                  {category.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-portfolio-border bg-portfolio-bg/65 px-3 py-2 text-xs font-medium text-portfolio-text transition hover:border-portfolio-lavender/50"
                    >
                      <TechIcon iconKey={skill.iconKey} />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
