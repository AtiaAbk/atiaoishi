export interface ResearchProject {
  id: string;
  role: string;
  organization: string;
  period: string;
  domain: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  workSamples?: { label: string; url: string }[];
}

export interface TrainingCertificate {
  id: string;
  title: string;
  issuer: string;
  url: string;
  status: string;
  category: string;
  summary: string;
  topics: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Startup & Leadership" | "Academic Research" | "Applied AI Research";
  period: string;
  url?: string;
  summary: string;
  bullets: string[];
}

export interface GitHubAchievement {
  id: string;
  name: string;
  multiplier?: string;
  image: string;
  description: string;
  url: string;
}

export const GITHUB_ACHIEVEMENTS: GitHubAchievement[] = [
  {
    id: "galaxy-brain",
    name: "Galaxy Brain",
    image: "https://github.githubassets.com/assets/galaxy-brain-default-847262c21056.png",
    description: "Accepted answer in GitHub Discussions",
    url: "https://github.com/AtiaAbk?achievement=galaxy-brain&tab=achievements",
  },
  {
    id: "pull-shark",
    name: "Pull Shark",
    multiplier: "x2",
    image: "https://github.githubassets.com/assets/pull-shark-bronze-a37accb528d1.png",
    description: "Opened pull requests that have been merged",
    url: "https://github.com/AtiaAbk?achievement=pull-shark&tab=achievements",
  },
  {
    id: "quickdraw",
    name: "Quickdraw",
    image: "https://github.githubassets.com/assets/quickdraw-default-39c6aec8ff89.png",
    description: "Closed an issue or PR within 5 minutes",
    url: "https://github.com/AtiaAbk?achievement=quickdraw&tab=achievements",
  },
  {
    id: "yolo",
    name: "YOLO",
    image: "https://github.githubassets.com/assets/yolo-default-be0bbff04951.png",
    description: "Merged a pull request without code review",
    url: "https://github.com/AtiaAbk?achievement=yolo&tab=achievements",
  },
];

export interface OpenSourceContribution {
  id: string;
  project: string;
  org: "google" | "ibm" | "apple" | "intel" | "owasp" | "kubeorch" | "sno" | "mirabase" | "openms" | "agent-trace" | "openrootdev" | "atia";
  orgLabel: string;
  repo: string;
  prNumber: string;
  pullNumber: number;
  role: "Maintainer" | "Contributor";
  status: string;
  prUrl: string;
  area: string;
  summary: string;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: "dataform-2675",
    project: "Google Dataform",
    org: "google",
    orgLabel: "Google",
    repo: "dataform-co/dataform",
    prNumber: "#2675",
    pullNumber: 2675,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/dataform-co/dataform/pull/2675",
    area: "TypeScript",
    summary: "Treat # comments like -- in SQLX lexer and formatter",
  },
  {
    id: "owasp-465",
    project: "OWASP DockSec",
    org: "owasp",
    orgLabel: "OWASP",
    repo: "OWASP/DockSec",
    prNumber: "#465",
    pullNumber: 465,
    role: "Contributor",
    status: "Approved · Closed",
    prUrl: "https://github.com/OWASP/DockSec/pull/465",
    area: "Python · CI",
    summary: "Mock KEV catalog in TestBaselineGate (#464 merged first)",
  },
  {
    id: "ibm-8074",
    project: "IBM MCP Context Forge",
    org: "ibm",
    orgLabel: "IBM",
    repo: "IBM/mcp-context-forge",
    prNumber: "#8074",
    pullNumber: 8074,
    role: "Contributor",
    status: "Open",
    prUrl: "https://github.com/IBM/mcp-context-forge/pull/8074",
    area: "Python · Plugins",
    summary: "Preserve content after void/self-closing dangerous tags",
  },
  {
    id: "apple-2231",
    project: "Apple MLX-LM",
    org: "apple",
    orgLabel: "Apple",
    repo: "ml-explore/mlx-lm",
    prNumber: "#2231",
    pullNumber: 2231,
    role: "Contributor",
    status: "Open",
    prUrl: "https://github.com/ml-explore/mlx-lm/pull/2231",
    area: "Python · LLM",
    summary: "Handle zero-argument and unnamed LongCat tool calls",
  },
  {
    id: "intel-2874",
    project: "Intel Auto-Round",
    org: "intel",
    orgLabel: "Intel",
    repo: "intel/auto-round",
    prNumber: "#2874",
    pullNumber: 2874,
    role: "Contributor",
    status: "Open",
    prUrl: "https://github.com/intel/auto-round/pull/2874",
    area: "Python · ML",
    summary: "Tighten scheme_entry validation for empty options and bool bits",
  },
  {
    id: "sno-355",
    project: "sno-ai",
    org: "sno",
    orgLabel: "sno-ai",
    repo: "sno-ai/agent-skills",
    prNumber: "#355",
    pullNumber: 355,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/sno-ai/agent-skills/pull/355",
    area: "Python · Shell",
    summary: "Handle non-object JSON and invalid UTF-8 in todo.sh ledger",
  },
  {
    id: "sno-356",
    project: "sno-ai",
    org: "sno",
    orgLabel: "sno-ai",
    repo: "sno-ai/agent-skills",
    prNumber: "#356",
    pullNumber: 356,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/sno-ai/agent-skills/pull/356",
    area: "Python · Shell",
    summary: "Reject out-of-range TODO_STALE_DAYS with exit 64",
  },
  {
    id: "sno-363",
    project: "sno-ai",
    org: "sno",
    orgLabel: "sno-ai",
    repo: "sno-ai/agent-skills",
    prNumber: "#363",
    pullNumber: 363,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/sno-ai/agent-skills/pull/363",
    area: "Bash",
    summary: "Validate UTC stamp format in cos-since.sh",
  },
  {
    id: "openrootdev-696",
    project: "OpenRootdev",
    org: "openrootdev",
    orgLabel: "OpenRootdev",
    repo: "OpenRootdev/toolindex",
    prNumber: "#696",
    pullNumber: 696,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/OpenRootdev/toolindex/pull/696",
    area: "JSON · Directory",
    summary: "Add repo-ready listing",
  },
  {
    id: "repoready-13",
    project: "repo-ready",
    org: "atia",
    orgLabel: "AtiaAbk (OSS)",
    repo: "AtiaAbk/repo-ready",
    prNumber: "#13",
    pullNumber: 13,
    role: "Maintainer",
    status: "Merged",
    prUrl: "https://github.com/AtiaAbk/repo-ready/pull/13",
    area: "Maintainer · Review",
    summary: "Detect broken relative README links (by @chenhuaicy)",
  },
  {
    id: "kubeorch-132",
    project: "KubeOrch",
    org: "kubeorch",
    orgLabel: "KubeOrch",
    repo: "KubeOrch/ui",
    prNumber: "#132",
    pullNumber: 132,
    role: "Contributor",
    status: "Approved",
    prUrl: "https://github.com/KubeOrch/ui/pull/132",
    area: "TypeScript · React",
    summary: "Show invite link copied toast only on clipboard success",
  },
  {
    id: "mirabase-693",
    project: "mirabase",
    org: "mirabase",
    orgLabel: "mirabase",
    repo: "mirabase/mirabase",
    prNumber: "#693",
    pullNumber: 693,
    role: "Contributor",
    status: "Open · Verified",
    prUrl: "https://github.com/mirabase/mirabase/pull/693",
    area: "Python · TS · Go",
    summary: "Stop change watch before buffered events after cancellation",
  },
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    id: "bauet-medical-ppe",
    role: "Research Volunteer",
    organization: "University Research Project, BAUET",
    period: "Sep 2025 – Present",
    domain: "Medical Endoscopy & Industrial Safety Computer Vision",
    metrics: [
      { label: "Endoscopy Dataset", value: "3,407 items • 11,915 labels" },
      { label: "Safety / PPE Dataset", value: "8,295 items • 14,152 labels" },
      { label: "Clinical Audit", value: "7,695 records • 4,824 issues resolved" },
    ],
    highlights: [
      "Annotated a clinical larynx medical endoscopy dataset (3,407 items; 11,915 anatomical labels across Epiglottis, Pyriform Fossa, and Vocal-Cord).",
      "Curated and labeled an industrial safety/PPE detection dataset spanning 8,295 items and 14,152 bounding-box labels.",
      "Audited 7,695 clinical records across 135 patient batches, systematically identifying and resolving 4,824 data quality issues.",
    ],
  },
  {
    id: "lezylabs-safety",
    role: "Researcher",
    organization: "LezyLabs",
    period: "Oct 2025 – May 2026",
    domain: "Real-Time Child Safety & Public Safety Hazard Detection",
    metrics: [
      { label: "Child Safety System", value: "3,279 items • 7,471 labels (8 classes)" },
      { label: "Public Safety System", value: "3,932 items • 4,577 labels (4 classes)" },
      { label: "Pipeline Scope", value: "Curation → Training → Evaluation" },
    ],
    highlights: [
      "Child Safety System: Led data collection, image generation, filtering, pre-processing, and annotation for 3,279 items (7,471 labels across 8 hazard classes).",
      "Executed object detection model training and evaluation for real-time hazard recognition including fire, stairs, knives, and open doors.",
      "Public Safety System: Collected and annotated 3,932 items (4,577 labels across 4 classes) in Roboflow for urban safety monitoring.",
    ],
    workSamples: [
      {
        label: "Work Sample 1 (Drive)",
        url: "https://drive.google.com/drive/folders/1VI1ODV0kfKfXsOllgWbDkygx0CIbm2i1",
      },
      {
        label: "Work Sample 2 (Drive)",
        url: "https://drive.google.com/drive/folders/1HgII376qOidYMGh4GtFojKxKDsQ4I6Uq?usp=sharing",
      },
    ],
  },
];

export const CERTIFICATES_TRAINING: TrainingCertificate[] = [
  {
    id: "arena-cybersecurity",
    title: "Cyber Security & Ethical Hacking",
    issuer: "Arena Web Security",
    url: "https://arenawebsecurity.net",
    status: "Ongoing",
    category: "Offensive & Defensive Security",
    summary:
      "Hands-on professional training in vulnerability assessment, web application security, OSINT reconnaissance, network scanning, and defensive remediation.",
    topics: ["Web App Penetration Testing", "OWASP Top 10", "OSINT & Recon", "Vulnerability Reporting"],
  },
  {
    id: "harvard-cs50-cyber",
    title: "CS50's Introduction to Cybersecurity",
    issuer: "Harvard University (CS50)",
    url: "https://pll.harvard.edu/course/cs50s-introduction-cybersecurity",
    status: "Ongoing",
    category: "Foundational Security Engineering",
    summary:
      "Rigorous study of account security, cryptography, network & software threats, authentication protocols, and risk-informed defensive system design.",
    topics: ["Cryptography & Hashing", "Authentication & Sessions", "Network Security", "Secure Software Design"],
  },
  {
    id: "uniqueit-ai-marketing",
    title: "AI Digital Marketing",
    issuer: "Unique IT",
    url: "https://uniqueittech.com",
    status: "Ongoing",
    category: "Applied AI & Digital Strategy",
    summary:
      "Applying generative AI workflows, data-driven audience analytics, and automation pipelines to modern digital growth and communication.",
    topics: ["AI Workflow Automation", "Audience Analytics", "Content Systems", "Growth Strategy"],
  },
];

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: "foxbat-intelligence",
    role: "Co-Founder",
    organization: "Foxbat Intelligence",
    type: "Startup & Leadership",
    period: "Active Venture",
    url: "https://foxbatintelligence.pages.dev/",
    summary:
      "Co-founded a community-focused cybersecurity initiative providing accessible security guidance and defensive remediation.",
    bullets: [
      "Offers free security consultation, vulnerability assessment, and malware removal services.",
      "Helps individuals and student/small organizations harden web applications and recover compromised systems.",
    ],
  },
  {
    id: "bauet-research",
    role: "Research Volunteer",
    organization: "University Research Project, BAUET",
    type: "Academic Research",
    period: "Sep 2025 – Present",
    summary:
      "Medical imaging dataset engineering and clinical record quality assurance at Bangladesh Army University of Engineering & Technology.",
    bullets: [
      "Annotated 11,702 combined medical endoscopy and PPE safety items totaling 26,067 precision labels.",
      "Resolved 4,824 clinical data discrepancies across 135 patient batches (7,695 audited records).",
    ],
  },
  {
    id: "lezylabs-researcher",
    role: "Researcher",
    organization: "LezyLabs",
    type: "Applied AI Research",
    period: "Oct 2025 – May 2026",
    summary:
      "End-to-end computer vision dataset curation, Roboflow annotation, and real-time hazard detection model training.",
    bullets: [
      "Built and evaluated real-time hazard detection models for Child Safety (fire, stairs, knives, open doors).",
      "Curated 7,211 combined Child Safety and Public Safety images totaling 12,048 multi-class labels.",
    ],
  },
];
