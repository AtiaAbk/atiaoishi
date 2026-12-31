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

export interface OpenSourceContribution {
  id: string;
  project: string;
  repo: string;
  prNumber: string;
  pullNumber: number;
  role: "Maintainer" | "Contributor";
  status: "Merged" | "Approved" | "Open · Verified" | "Open" | "Closed";
  prUrl: string;
  technologies: string[];
  summary: string;
}

export const OPEN_SOURCE_CONTRIBUTIONS: OpenSourceContribution[] = [
  {
    id: "dataform-2675",
    project: "Google Dataform",
    repo: "dataform-co/dataform",
    prNumber: "PR #2675",
    pullNumber: 2675,
    role: "Contributor",
    status: "Merged",
    prUrl: "https://github.com/dataform-co/dataform/pull/2675",
    technologies: ["TypeScript", "Moo Lexer", "Google Cloud Build (Bazel CI)"],
    summary:
      "Fixed SQLX lexer and formatter handling of # single-line comments, including CRLF line-ending normalization in google-sql-syntax-ts; addressed breaking-change review feedback and added unit/core tests (Google CLA signed).",
  },
  {
    id: "kubeorch-132",
    project: "KubeOrch",
    repo: "KubeOrch/ui",
    prNumber: "PR #132",
    pullNumber: 132,
    role: "Contributor",
    status: "Approved",
    prUrl: "https://github.com/KubeOrch/ui/pull/132",
    technologies: ["TypeScript", "React", "Next.js", "Vitest"],
    summary:
      "Fixed invite-link clipboard error handling with an in-flight useRef guard and deferred-promise unit tests covering pending, success, rejection, and missing-clipboard states.",
  },
  {
    id: "mirabase-693",
    project: "mirabase",
    repo: "mirabase/mirabase",
    prNumber: "PR #693",
    pullNumber: 693,
    role: "Maintainer",
    status: "Open · Verified",
    prUrl: "https://github.com/mirabase/mirabase/pull/693",
    technologies: ["Python", "TypeScript", "Go"],
    summary:
      "Fixed mid-page change-cancellation cursor handling consistently across all three SDKs with regression tests and changelog updates; independently verified against main.",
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
