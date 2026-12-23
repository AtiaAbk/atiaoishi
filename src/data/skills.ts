export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  accent: "purple" | "cyan" | "indigo" | "emerald" | "amber";
  skills: {
    name: string;
    detail?: string;
  }[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    subtitle: "Systems, application, query, and shader languages verified in GitHub repositories",
    accent: "purple",
    skills: [
      { name: "Python", detail: "AI/CV, CLI engines, Streamlit, Async bots" },
      { name: "Java", detail: "libGDX 3D games, LWJGL3 desktop apps" },
      { name: "TypeScript", detail: "Next.js App Router, Cloudflare Workers" },
      { name: "C++", detail: "Unreal Engine 5.8 & optical communication" },
      { name: "C", detail: "Systems fundamentals & console applications" },
      { name: "SQL", detail: "SQLite, MySQL & Cloudflare D1 queries" },
      { name: "GLSL", detail: "Custom bloom, water & post-process shaders" },
      { name: "Bash / Shell", detail: "Linux automation & macOS diagnostics" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI, Computer Vision & Agentic Systems",
    subtitle: "Object detection, dataset curation, predictive modeling, and local-first AI workflows",
    accent: "cyan",
    skills: [
      { name: "YOLOv8 (Ultralytics)", detail: "Real-time multi-class detection & tracking" },
      { name: "OpenCV & cvzone", detail: "Video pipelines, HUD overlays & filtering" },
      { name: "Roboflow", detail: "18,900+ research items curated & annotated" },
      { name: "Scikit-learn", detail: "Regression modeling & customer analytics" },
      { name: "Pandas & NumPy", detail: "EDA, data cleaning & feature pipelines" },
      { name: "Matplotlib & Seaborn", detail: "Statistical & residual visualizations" },
      { name: "RAG & Agentic AI", detail: "n8n Workflow Automation & MCP tools" },
      { name: "PocketSphinx & pyttsx3", detail: "Offline speech recognition & synthesis" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity & Linux Systems",
    subtitle: "Vulnerability assessment, defensive hardening, and multi-distro Linux administration",
    accent: "emerald",
    skills: [
      { name: "Vulnerability Assessment", detail: "OWASP Top 10, input validation & auditing" },
      { name: "Burp Suite & Acunetix", detail: "Web application security testing" },
      { name: "Nmap & Wireshark", detail: "Network reconnaissance & packet analysis" },
      { name: "Metasploit", detail: "Authorized lab security assessment" },
      { name: "Linux Administration", detail: "Ubuntu Server, Kali Linux & Fedora" },
      { name: "Server Management", detail: "RBAC controls, audit logging & hardening" },
    ],
  },
  {
    id: "web-cloud",
    title: "Full-Stack Web, Edge & Databases",
    subtitle: "Modern full-stack interfaces, serverless edge runtimes, and relational persistence",
    accent: "indigo",
    skills: [
      { name: "Next.js & React", detail: "App Router, vinext & responsive UI design" },
      { name: "Tailwind CSS", detail: "Design systems, glassmorphism & motion" },
      { name: "Cloudflare Workers & D1", detail: "Edge deployment, Prisma ORM & Workers KV" },
      { name: "Streamlit", detail: "Interactive analytics & productivity apps" },
      { name: "Django", detail: "Python web backend architecture" },
      { name: "Firebase & Supabase", detail: "Realtime cloud sync & authentication" },
      { name: "Docker, Git & GitHub", detail: "Containerized builds & collaborative PRs" },
    ],
  },
  {
    id: "engineering-3d",
    title: "3D Graphics, Simulation & Engineering Tools",
    subtitle: "Real-time 3D engines, scientific computing, and electromagnetic/CAD design",
    accent: "amber",
    skills: [
      { name: "libGDX & LWJGL3", detail: "Procedural 3D geometry & shader pipelines" },
      { name: "Unreal Engine 5", detail: "1:1 metric digital twins & Software Lumen" },
      { name: "MATLAB", detail: "Signal analysis & engineering simulation" },
      { name: "CST Studio Suite", detail: "Electromagnetic & antenna simulation" },
      { name: "AutoCAD", detail: "2D/3D technical engineering drafting" },
      { name: "Canva & CapCut", detail: "Visual communication & media production" },
    ],
  },
];

export const SOFT_SKILLS = [
  {
    category: "Communication & Presentation",
    items: ["Clear Technical Communication", "Presentation Delivery", "Active Listening"],
  },
  {
    category: "Leadership & Teamwork",
    items: ["Team Leadership", "Cross-Functional Git Collaboration", "Time Management"],
  },
  {
    category: "Business & Security Mindset",
    items: ["Client Consultation", "Relationship Building", "Social Engineering Awareness"],
  },
  {
    category: "Personal Engineering Strengths",
    items: ["First-Principles Problem Solving", "Rapid Learning", "Attention to Detail"],
  },
];
