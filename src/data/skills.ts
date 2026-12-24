export interface SkillEntry {
  name: string;
  iconKey: string;
  context?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: SkillEntry[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core compiled, interpreted, and query languages used across systems and applications.",
    items: [
      { name: "Python", iconKey: "python", context: "AI, CV, CLI & Data" },
      { name: "C", iconKey: "c", context: "Systems & Fundamentals" },
      { name: "C++", iconKey: "cpp", context: "Simulation & UE5" },
      { name: "Java", iconKey: "java", context: "libGDX 3D & Desktop" },
      { name: "SQL", iconKey: "sql", context: "Relational Queries" },
      { name: "PHP", iconKey: "sql", context: "Web & Backend" },
      { name: "TypeScript", iconKey: "typescript", context: "Next.js & Workers" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Real-time vision pipelines, dataset engineering, training, and quantitative evaluation.",
    items: [
      { name: "Computer Vision", iconKey: "vision" },
      { name: "Object Detection", iconKey: "vision" },
      { name: "Data Annotation & Pre-processing", iconKey: "roboflow" },
      { name: "YOLOv8", iconKey: "yolo" },
      { name: "OpenCV", iconKey: "opencv" },
      { name: "Roboflow", iconKey: "roboflow" },
      { name: "Model Training & Fine-Tuning", iconKey: "training" },
      { name: "Model Evaluation", iconKey: "evaluation" },
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    description: "Context-aware retrieval architectures, tool protocols, and automated agent workflows.",
    items: [
      { name: "Retrieval-Augmented Generation (RAG)", iconKey: "rag" },
      { name: "n8n", iconKey: "n8n" },
      { name: "Model Context Protocol (MCP)", iconKey: "mcp" },
      { name: "Workflow Automation", iconKey: "automation" },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    description: "Vulnerability assessment, network inspection, Linux hardening, and defensive security.",
    items: [
      { name: "Vulnerability Assessment", iconKey: "shield" },
      { name: "Linux Administration", iconKey: "linux" },
      { name: "Server Management", iconKey: "linux" },
      { name: "Networking Fundamentals", iconKey: "network" },
      { name: "Wireshark", iconKey: "wireshark" },
      { name: "Nmap", iconKey: "nmap" },
      { name: "Burp Suite", iconKey: "burp" },
      { name: "Metasploit", iconKey: "metasploit" },
      { name: "Acunetix", iconKey: "acunetix" },
    ],
  },
  {
    id: "development",
    title: "Development",
    description: "Full-stack web frameworks, version control workflows, and containerized delivery.",
    items: [
      { name: "React", iconKey: "react" },
      { name: "Next.js", iconKey: "nextjs" },
      { name: "Django", iconKey: "django" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Docker", iconKey: "docker" },
      { name: "VS Code", iconKey: "typescript" },
      { name: "PyCharm", iconKey: "python" },
      { name: "Android Studio", iconKey: "java" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Embedded, relational, serverless edge, and real-time cloud data stores.",
    items: [
      { name: "MySQL", iconKey: "mysql" },
      { name: "SQLite", iconKey: "sqlite" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "Supabase", iconKey: "supabase" },
      { name: "Cloudflare D1", iconKey: "cloudflare" },
    ],
  },
  {
    id: "data-engineering",
    title: "Data & Engineering",
    description: "Scientific computing, statistical modeling, CAD/electromagnetic simulation, and 3D engines.",
    items: [
      { name: "NumPy", iconKey: "numpy" },
      { name: "Pandas", iconKey: "pandas" },
      { name: "Scikit-learn", iconKey: "sklearn" },
      { name: "Streamlit", iconKey: "streamlit" },
      { name: "Google Colab", iconKey: "training" },
      { name: "Seaborn", iconKey: "pandas" },
      { name: "Matplotlib", iconKey: "pandas" },
      { name: "MATLAB", iconKey: "matlab" },
      { name: "AutoCAD", iconKey: "autocad" },
      { name: "CST Studio", iconKey: "cst" },
      { name: "Unreal Engine", iconKey: "unreal" },
      { name: "Canva", iconKey: "unreal" },
      { name: "CapCut", iconKey: "unreal" },
    ],
  },
];
