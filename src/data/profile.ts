export interface ContactChannel {
  id: string;
  label: string;
  handle: string;
  href: string;
}

export const PROFILE_DATA = {
  name: "Atia Sanjida",
  brandPrefix: "A.S.",
  brandAccent: "Oishi",
  fullName: "Atia Sanjida (Oishi)",
  handle: "AtiaAbk",
  badgeText: "B.Sc. in ICE • BAUET",
  headlineTop: "Hi, I’m",
  headlineGradient: "Atia Sanjida",
  subtitle: "learner and security researcher",
  methodologyQuote: 'First Principles — "Dissecting systems from memory layout to logic"',
  location: "Rajshahi, Bangladesh",
  institution: "Bangladesh Army University of Engineering & Technology (BAUET)",
  degree: "B.Sc. in Information & Communication Engineering",
  academicStatus: "3rd Year, 2nd Semester",
  cgpa: "3.72",
  phone: "+880 1708-341409",
  email: "atia.abk@gmail.com",
  cvEmail: "atiasanjida1209@gmail.com",
  cvUrl: "/cv/Atia_Sanjida_CV.pdf",
  portraitWebp: "/images/atia-profile.webp",
  portraitCutoutPng: "/images/profile/atia-cutout.png",
  portraitOriginal: "/images/profile/atia-portrait.jpg",
  heroPhoto: "/images/profile/atia-hero.jpg",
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
  aboutSpecs: [
    {
      label: "Core Track",
      value: "Systems Engineering & Defensive Security Research",
    },
    {
      label: "Security Lab",
      value: "Vulnerability Analysis, Ethical Hacking & OS Internals",
    },
    {
      label: "Applied AI",
      value: "Python & AI / ML • Agentic AI Workflows & Real-Time Computer Vision (YOLOv8)",
    },
    {
      label: "Workstation & Engineering",
      value: "Linux (Kali Linux, Ubuntu LTS, Fedora) • CST Studio, MATLAB, AutoCAD, Unreal 5",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Information & Communication Engineering",
      institution: "Bangladesh Army University of Engineering & Technology (BAUET)",
      period: "Pursuing • 3rd Year, 2nd Semester",
      result: "CGPA 3.72",
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Rajshahi Government Women's College",
      period: "2023",
      result: "GPA 5.00",
    },
    {
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Fotepur Bausha High School",
      period: "2021",
      result: "GPA 5.00",
    },
  ],
  languages: [
    { language: "Bangla", speaking: "Native", writing: "Native" },
    { language: "English", speaking: "Fluent", writing: "Fluent" },
  ],
  aboutPage: {
    handle: "@atia_abk",
    subtitleLine: "Student / Rajshahi / Bangladesh",
    location: "Rajshahi, Bangladesh",
    paragraph:
      "I'm Atia Sanjida, Co-Founder of Foxbat Intelligence, a cybersecurity startup providing free security consultation, vulnerability assessment, and malware removal services. Based in Rajshahi, Bangladesh, I am pursuing my B.Sc. in Information and Communication Engineering (ICE) at Bangladesh Army University of Engineering & Technology (BAUET), currently in my 3rd year, 2nd semester. I focus on system engineering (Linux, networking, and DevOps) and cybersecurity, while exploring AI/ML with Python. All of my work and projects are available on GitHub.",
  },
} as const;
