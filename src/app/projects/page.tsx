"use client";

import React from "react";
import { useGitHubStats } from "@/lib/github/useGitHubStats";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GitHubSection } from "@/components/GitHubSection";
import { Footer } from "@/components/Footer";

export default function ProjectsPage() {
  const { data: github } = useGitHubStats();

  return (
    <div className="flex min-h-screen flex-col bg-portfolio-bg text-portfolio-text">
      <Navbar />
      <main className="flex-1 pt-20">
        <ProjectsSection liveRepos={github.repos} />
        <GitHubSection github={github} />
      </main>
      <Footer />
    </div>
  );
}
