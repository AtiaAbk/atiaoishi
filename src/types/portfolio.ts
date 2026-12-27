export type ProjectCategory =
  | "All"
  | "AI & Computer Vision"
  | "Full-Stack Web"
  | "3D Graphics & Games"
  | "Data Science & ML"
  | "Cybersecurity & Systems"
  | "Productivity & Open Source";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  isBlueprint?: boolean;
  videoSrc?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  repoName: string;
  title: string;
  shortTitle: string;
  oneLineSummary: string;
  description: string;
  category: Exclude<ProjectCategory, "All">;
  featured: boolean;
  priorityOrder: number;
  isTeamProject?: boolean;
  roleBadge?: string;
  contributionHighlight?: string;
  verificationNote?: string;
  technologies: string[];
  primaryLanguage: string;
  languageBreakdown: Record<string, number>;
  features: string[];
  implementationDetails: string[];
  thumbnail: ProjectImage;
  gallery: ProjectImage[];
  githubUrl: string;
  liveUrl?: string;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubLiveRepoStats {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
  pushed_at: string;
  topics?: string[];
}

export interface GitHubLivePayload {
  source: "github-live-api" | "verified-snapshot-fallback";
  fetchedAt: string;
  profile: {
    login: string;
    html_url: string;
    avatar_url: string;
    bio: string;
    public_repos: number;
    followers: number;
    following: number;
    totalContributions: number;
    totalCommits: number;
    totalPullRequests: number;
  };
  languageTotals: {
    language: string;
    bytes: number;
    percentage: number;
    color: string;
  }[];
  repos: Record<string, GitHubLiveRepoStats>;
}
