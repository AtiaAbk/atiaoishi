export interface GigPackage {
  name: "Basic" | "Standard" | "Premium";
  price: string;
  delivery: string;
  summary: string;
  features: string[];
}

export interface ServiceGig {
  id: string;
  category: "Cybersecurity" | "AI & ML" | "Systems & Web" | "Data QA";
  title: string;
  startingPrice: string;
  deliveryLabel: string;
  badge?: string;
  iconKey: "security" | "ai" | "systems" | "data";
  accentGradient: string;
  sellerTag: string;
  packages: GigPackage[];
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

export const GIG_CATEGORIES = [
  "All",
  "Cybersecurity",
  "AI & ML",
  "Systems & Web",
  "Data QA",
] as const;

export const SERVICE_GIGS: ServiceGig[] = [
  {
    id: "vapt-hardening",
    category: "Cybersecurity",
    title: "I will perform a web app vulnerability assessment & security hardening report",
    startingPrice: "$49",
    deliveryLabel: "2–4 days",
    badge: "Popular Gig",
    iconKey: "security",
    accentGradient: "from-[#d63e38]/28 via-[#261818] to-[#141718]",
    sellerTag: "Foxbat Intelligence · Co-Founder",
    packages: [
      {
        name: "Basic",
        price: "Free / $25",
        delivery: "2 days",
        summary: "Quick surface scan & prioritized risk snapshot.",
        features: ["OWASP Top 10 checklist", "Summary findings PDF", "Actionable quick wins"],
      },
      {
        name: "Standard",
        price: "$49",
        delivery: "3 days",
        summary: "Thorough web app audit with PoC steps & fixes.",
        features: ["Manual logic & auth review", "Full remediation report", "1x follow-up re-check"],
      },
      {
        name: "Premium",
        price: "$99",
        delivery: "5 days",
        summary: "Full web + API audit plus hardening consultation.",
        features: ["Deep web & API assessment", "Server hardening checklist", "2x re-test + call support"],
      },
    ],
  },
  {
    id: "cv-ai-prototype",
    category: "AI & ML",
    title: "I will build a custom YOLOv8 computer vision or Python AI prototype",
    startingPrice: "$99",
    deliveryLabel: "4–7 days",
    badge: "Featured",
    iconKey: "ai",
    accentGradient: "from-[#e85c3f]/24 via-[#241a18] to-[#141718]",
    sellerTag: "Applied AI & CV Specialist",
    packages: [
      {
        name: "Basic",
        price: "$99",
        delivery: "4 days",
        summary: "Clean baseline model trained on your dataset.",
        features: ["Dataset prep + YOLOv8 train", "Metrics & confusion matrix", "Inference Python script"],
      },
      {
        name: "Standard",
        price: "$159",
        delivery: "6 days",
        summary: "Optimized model with live webcam/video demo.",
        features: ["Hyperparameter tuning", "Real-time tracking/counting", "Clean documentation"],
      },
      {
        name: "Premium",
        price: "$249",
        delivery: "10 days",
        summary: "End-to-end AI prototype with UI dashboard.",
        features: ["Custom Streamlit/Web UI", "RAG or API integration", "Deployment guidance"],
      },
    ],
  },
  {
    id: "linux-web-systems",
    category: "Systems & Web",
    title: "I will deploy & harden your Linux server or modern Next.js web app",
    startingPrice: "$79",
    deliveryLabel: "3–5 days",
    iconKey: "systems",
    accentGradient: "from-[#9aa0a8]/22 via-[#1c2022] to-[#141718]",
    sellerTag: "Linux & Systems Engineer",
    packages: [
      {
        name: "Basic",
        price: "$79",
        delivery: "3 days",
        summary: "Clean production deployment with HTTPS.",
        features: ["Cloudflare / VPS deploy", "SSL + domain setup", "Basic firewall rules"],
      },
      {
        name: "Standard",
        price: "$129",
        delivery: "5 days",
        summary: "Full responsive Next.js landing page + hardened host.",
        features: ["Custom dark-theme UI", "SSH & fail2ban hardening", "Speed & SEO check"],
      },
      {
        name: "Premium",
        price: "$199",
        delivery: "7 days",
        summary: "Multi-page web platform with DB & CI/CD.",
        features: ["Workers/D1 or SQL setup", "Automated backups", "Post-launch support"],
      },
    ],
  },
  {
    id: "dataset-qa",
    category: "Data QA",
    title: "I will annotate & audit computer vision datasets with high precision QA",
    startingPrice: "$39",
    deliveryLabel: "2–4 days",
    iconKey: "data",
    accentGradient: "from-[#b83530]/22 via-[#20191a] to-[#141718]",
    sellerTag: "18,900+ Research Images Annotated",
    packages: [
      {
        name: "Basic",
        price: "$39",
        delivery: "2 days",
        summary: "Precision labeling for up to 300 images.",
        features: ["Roboflow / YOLO export", "Class consistency check", "Clean folder structure"],
      },
      {
        name: "Standard",
        price: "$79",
        delivery: "4 days",
        summary: "Labeling + QA audit for up to 1,000 images.",
        features: ["Bounding box QA audit", "Error correction log", "Train/val/test split"],
      },
      {
        name: "Premium",
        price: "Custom",
        delivery: "Flexible",
        summary: "Large-scale medical or safety research dataset.",
        features: ["Batch QA & reporting", "Guideline documentation", "Ongoing team support"],
      },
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
    downloadUrl: "/cv",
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
