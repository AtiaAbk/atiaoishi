"use client";

import React from "react";
import { useGitHubStats } from "@/lib/github/useGitHubStats";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GitHubSection } from "@/components/GitHubSection";
import { Footer } from "@/components/Footer";

export default function ProjectsPage() {
  const { data: github, loading, refresh } = useGitHubStats();

  return (
    <div className="ambient-subpage-bg flex min-h-screen flex-col text-portfolio-text">
      <main className="flex-1 pt-20">
        <ProjectsSection liveRepos={github.repos} />
        <GitHubSection github={github} loading={loading} onRefresh={refresh} />
      </main>
      <Footer />
    </div>
  );
}
