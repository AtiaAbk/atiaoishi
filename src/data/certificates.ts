export interface CertificateRecord {
  id: string;
  title: string;
  provider: string;
  status: "completed" | "ongoing";
  date?: string;
  credentialId?: string;
  verificationUrl?: string;
  courseUrl?: string;
  imageUrl?: string;
  pdfUrl?: string;
  category: string;
  summary: string;
  topics: string[];
}

/**
 * Centralized certificate & training registry.
 * Add completed certificates to COMPLETED_CERTIFICATES (with optional imageUrl, pdfUrl,
 * credentialId, date, and verificationUrl) — the Certificates section & modal render them
 * automatically without requiring any component edits.
 */
export const COMPLETED_CERTIFICATES: CertificateRecord[] = [];

export const ONGOING_TRAINING: CertificateRecord[] = [
  {
    id: "arena-cyber-ethical-hacking",
    title: "Cyber Security & Ethical Hacking",
    provider: "Arena Web Security",
    status: "ongoing",
    date: "Ongoing",
    courseUrl: "https://arenawebsecurity.net/",
    category: "Cybersecurity & Vulnerability Assessment",
    summary:
      "Structured practical training covering web application security testing, OWASP vulnerabilities, reconnaissance methodologies, network scanning, and responsible remediation.",
    topics: [
      "Vulnerability Assessment",
      "OWASP Web Security",
      "Network & OSINT Analysis",
      "Defensive Remediation",
    ],
  },
  {
    id: "harvard-cs50-cybersecurity",
    title: "CS50's Introduction to Cybersecurity",
    provider: "Harvard University",
    status: "ongoing",
    date: "Ongoing",
    courseUrl: "https://pll.harvard.edu/course/cs50s-introduction-cybersecurity",
    category: "Foundational Security Engineering",
    summary:
      "Harvard University coursework examining account and data protection, cryptography, authentication protocols, network/software threats, and secure system design trade-offs.",
    topics: [
      "Account & Data Security",
      "Cryptography & Hashing",
      "Network & Software Defense",
      "Risk-Based Security Design",
    ],
  },
  {
    id: "uniqueit-ai-digital-marketing",
    title: "AI Digital Marketing",
    provider: "Unique IT",
    status: "ongoing",
    date: "Ongoing",
    courseUrl: "https://uniqueittech.com/",
    category: "Applied AI & Digital Strategy",
    summary:
      "Practical coursework integrating AI-assisted workflows, audience analytics, and digital communication systems for modern product outreach.",
    topics: [
      "AI Content & Workflow Systems",
      "Audience & Campaign Analytics",
      "Digital Brand Positioning",
    ],
  },
];
