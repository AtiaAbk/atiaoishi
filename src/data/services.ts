export interface ServiceOffering {
  id: string;
  category: string;
  title: string;
  tagline: string;
  priceLabel: string;
  turnaround: string;
  iconKey: "security" | "ai" | "systems" | "data";
  featured?: boolean;
  deliverables: string[];
}

export interface ResourceItem {
  id: string;
  title: string;
  format: string;
  priceLabel: string;
  isFree: boolean;
  description: string;
  downloadUrl?: string;
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "vapt-hardening",
    category: "Cybersecurity",
    title: "Web App Vulnerability Assessment",
    tagline: "Actionable security audit, risk rating, and hardening guide for web apps and APIs.",
    priceLabel: "From $49 / Free Audit",
    turnaround: "2–4 days",
    iconKey: "security",
    featured: true,
    deliverables: [
      "OWASP Top 10 & logic review",
      "Prioritized remediation checklist",
      "Post-fix verification pass",
    ],
  },
  {
    id: "cv-ai-prototype",
    category: "AI & Computer Vision",
    title: "YOLOv8 & AI Prototype Build",
    tagline: "Custom detection, tracking, or RAG workflow prototype tailored to your dataset.",
    priceLabel: "From $99",
    turnaround: "4–7 days",
    iconKey: "ai",
    deliverables: [
      "Training & evaluation notebook",
      "Real-time inference script (Python)",
      "Accuracy metrics & confusion report",
    ],
  },
  {
    id: "linux-web-systems",
    category: "Systems & Web",
    title: "Linux Server & Modern Web Setup",
    tagline: "Clean Next.js/Cloudflare deployment, Linux hardening, and reverse-proxy setup.",
    priceLabel: "From $79",
    turnaround: "3–5 days",
    iconKey: "systems",
    deliverables: [
      "Responsive UI + clean deployment",
      "SSH, firewall & HTTPS hardening",
      "Monitoring & backup basics",
    ],
  },
  {
    id: "dataset-qa",
    category: "Data Engineering",
    title: "Dataset Annotation & QA Audit",
    tagline: "High-precision bounding-box labeling and quality verification for ML projects.",
    priceLabel: "Custom Quote",
    turnaround: "Flexible",
    iconKey: "data",
    deliverables: [
      "Multi-class Roboflow/YOLO exports",
      "Consistency & label-error audit",
      "Clean train/val/test split",
    ],
  },
];

export const RESOURCE_ITEMS: ResourceItem[] = [
  {
    id: "cv-portfolio-ref",
    title: "Atia Sanjida — Verified CV & Profile",
    format: "PDF · 2 pages",
    priceLabel: "Free",
    isFree: true,
    description: "Download the latest signed curriculum vitae with verified academic, research, and project details.",
    downloadUrl: "/cv/Atia_Sanjida_CV.pdf",
  },
  {
    id: "linux-hardening-pack",
    title: "Linux Server Hardening Checklist",
    format: "PDF / Markdown Pack",
    priceLabel: "$5",
    isFree: false,
    description: "Step-by-step SSH, UFW, fail2ban, and permissions checklist for fresh Ubuntu & Fedora servers.",
  },
  {
    id: "vapt-starter-kit",
    title: "Web App VAPT Starter Guide",
    format: "Guide + Report Template",
    priceLabel: "$9",
    isFree: false,
    description: "Structured testing workflow and client-ready vulnerability reporting template for students & indie devs.",
  },
  {
    id: "cv-qa-sheet",
    title: "Computer Vision Dataset QA Playbook",
    format: "Checklist + Script",
    priceLabel: "$7",
    isFree: false,
    description: "Best practices from annotating 18,900+ research images and auditing 7,695 clinical records.",
  },
];

export const PAYMENT_METHODS = [
  "bKash / Nagad",
  "Bank Transfer",
  "Card / International",
  "Free Initial Consultation",
] as const;
