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
import { FloatingServicesButton } from "@/components/FloatingServicesButton";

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

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const HeaderIcon = CATEGORY_HEADER_ICON[category.id] ?? Layers;
            return (
              <motion.div
                key={category.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.48,
                  delay: prefersReducedMotion ? 0 : Math.min(idx * 0.06, 0.3),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`surface-card group flex flex-col rounded-2xl p-6 hover:-translate-y-1 ${
                  category.id === "data-engineering" ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-portfolio-primary/25 bg-portfolio-primary/15 text-portfolio-lavender transition-all duration-200 group-hover:border-portfolio-primary/50 group-hover:bg-portfolio-primary/20 group-hover:shadow-[0_0_20px_-6px_rgba(214,62,56,0.55)]">
                    <HeaderIcon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg font-bold text-portfolio-text transition-colors duration-200 group-hover:text-white">
                      {category.title}
                    </h3>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-xl border border-portfolio-border bg-portfolio-bg/70 px-3 py-2 text-xs font-medium text-portfolio-text transition-all duration-200 hover:-translate-y-0.5 hover:border-portfolio-primary/55 hover:bg-portfolio-primary/10 hover:text-white hover:shadow-[0_6px_18px_-6px_rgba(214,62,56,0.35)]"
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
