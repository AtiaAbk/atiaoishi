"use client";

import React from "react";
import { PROJECTS_DATA } from "@/data/projects";
import { useGitHubStats } from "@/lib/github/useGitHubStats";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ResearchSection } from "@/components/ResearchSection";
import { CertificatesSection } from "@/components/CertificatesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { GitHubSection } from "@/components/GitHubSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function PortfolioHomePage() {
  const { data: github } = useGitHubStats();

  return (
    <div className="min-h-screen bg-portfolio-bg text-portfolio-text">
      <Navbar />
      <main>
        <HeroSection curatedProjectCount={PROJECTS_DATA.length} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection liveRepos={github.repos} />
        <ResearchSection />
        <CertificatesSection />
        <ExperienceSection />
        <GitHubSection github={github} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
