export interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const PROFILE_DATA = {
  name: "Atia Sanjida",
  fullName: "Atia Sanjida (Oishi)",
  handle: "AtiaAbk",
  githubBio: "Student | Exploring Python, AI/ML & Cybersecurity",
  badgeText: "B.Sc. ICE Student • BAUET",
  headlineTop: "Engineering Ideas Into",
  headlineGradient: "Intelligent Solutions.",
  subtitle:
    "Exploring Python, AI/ML, computer vision, and defensive cybersecurity as an Information & Communication Engineering student building practical, research-backed solutions.",
  careerObjective:
    "Information & Communication Engineering student at Bangladesh Army University of Engineering & Technology (BAUET) with hands-on research and project experience in Python, computer vision, machine learning, and cybersecurity. Passionate about solving real-world problems, collaborating in engineering teams, and continuously advancing in applied AI and systems security.",
  location: "Rajshahi, Bangladesh",
  institution: "Bangladesh Army University of Engineering & Technology (BAUET)",
  degree: "B.Sc. in Information & Communication Engineering",
  academicStatus: "3rd Year, 2nd Semester",
  cgpa: "3.72",
  email: "atia.abk@gmail.com",
  cvEmail: "atiasanjida1209@gmail.com",
  cvUrl: "/cv/Atia_Sanjida_CV.pdf",
  portraitWebp: "/images/atia-profile.webp",
  portraitCutoutPng: "/images/profile/atia-cutout.png",
  portraitOriginal: "/images/profile/atia-portrait.jpg",
  socials: {
    github: "https://github.com/AtiaAbk",
    linkedin: "https://www.linkedin.com/in/atia-sanjida-085947233/",
    twitter: "https://twitter.com/AtiaOishe",
    facebook: "https://www.facebook.com/AtiaAbk",
    discord: "https://discord.com/users/atia_abk",
    reddit: "https://www.reddit.com/user/Funny_Trust8933/",
    existingPortfolio: "https://atiaoishi.pages.dev",
    foxbat: "https://foxbatintelligence.pages.dev/",
  },
  contactChannels: [
    {
      id: "github",
      label: "GitHub",
      handle: "@AtiaAbk",
      href: "https://github.com/AtiaAbk",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "Atia Sanjida",
      href: "https://www.linkedin.com/in/atia-sanjida-085947233/",
    },
    {
      id: "twitter",
      label: "Twitter / X",
      handle: "@AtiaOishe",
      href: "https://twitter.com/AtiaOishe",
    },
    {
      id: "discord",
      label: "Discord",
      handle: "atia_abk",
      href: "https://discord.com/users/atia_abk",
    },
    {
      id: "facebook",
      label: "Facebook",
      handle: "@AtiaAbk",
      href: "https://www.facebook.com/AtiaAbk",
    },
    {
      id: "reddit",
      label: "Reddit",
      handle: "u/Funny_Trust8933",
      href: "https://www.reddit.com/user/Funny_Trust8933/",
    },
  ] as ContactChannel[],
  identities: [
    "Python & AI/ML Researcher",
    "Cybersecurity Explorer",
    "Information & Communication Engineering Student",
    "Computer Vision & Dataset Researcher",
  ],
  aboutPillars: [
    {
      title: "ICE Engineering Education",
      description:
        "Pursuing B.Sc. in Information & Communication Engineering at BAUET (3rd Year, 2nd Semester, CGPA 3.72) following consecutive 5.00 GPAs in HSC and SSC Science.",
    },
    {
      title: "Python, AI/ML & Computer Vision",
      description:
        "Building real-time YOLOv8 object detection pipelines, OpenCV analytics, agentic RAG/MCP workflows, and local cognitive assistants in Python.",
    },
    {
      title: "Applied Systems & Web Projects",
      description:
        "Creating practical applications spanning Streamlit ML dashboards, SQLite task tools, Cloudflare Workers & Next.js team web apps, and Java/libGDX 3D environments.",
    },
    {
      title: "Defensive Cybersecurity & Research",
      description:
        "Co-Founder of Foxbat Intelligence offering free security consultation and vulnerability assessment, alongside medical endoscopy and public-safety AI research.",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Information & Communication Engineering",
      institution: "Bangladesh Army University of Engineering & Technology (BAUET)",
      period: "Pursuing • 3rd Year, 2nd Semester",
      result: "CGPA 3.72 (up to last semester)",
      summary:
        "Focused on Python, applied machine learning, computer vision dataset research, communication systems, and defensive cybersecurity.",
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Rajshahi Government Women's College",
      period: "2023",
      result: "GPA 5.00 / 5.00",
      summary: "Graduated with top academic distinction in the Science stream.",
    },
    {
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Fotepur Bausha High School",
      period: "2021",
      result: "GPA 5.00 / 5.00",
      summary: "Completed secondary education in Science with a 5.00 GPA.",
    },
  ],
  languages: [
    { language: "Bangla", speaking: "Native", writing: "Native" },
    { language: "English", speaking: "Fluent", writing: "Fluent" },
    { language: "Hindi", speaking: "Conversational", writing: "—" },
    { language: "Urdu", speaking: "Conversational", writing: "—" },
  ],
} as const;
