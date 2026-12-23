export const PROFILE_DATA = {
  name: "Atia Sanjida",
  handle: "AtiaAbk",
  badgeText: "B.Sc. ICE Student • BAUET",
  headlineTop: "Engineering Ideas Into",
  headlineGradient: "Intelligent Solutions.",
  subtitle:
    "Exploring the intersection of software engineering, artificial intelligence, and cybersecurity to build meaningful technology.",
  careerObjective:
    "Information & Communication Engineering undergraduate with hands-on project and research experience across real-time computer vision, local-first AI agents, full-stack edge web engineering, 3D graphics, and defensive cybersecurity. Driven by first-principles problem solving and collaborative engineering.",
  location: "Rajshahi, Bangladesh",
  email: "atiasanjida1209@gmail.com",
  secondaryEmail: "atia.abk@gmail.com",
  phone: "+880 1708-341409",
  cvUrl: "/cv/Atia_Sanjida_CV.pdf",
  portraitCutoutWebp: "/images/profile/atia-cutout.webp",
  portraitCutoutPng: "/images/profile/atia-cutout.png",
  portraitOriginal: "/images/profile/atia-portrait.jpg",
  socials: {
    github: "https://github.com/AtiaAbk",
    linkedin: "https://www.linkedin.com/in/atia-sanjida-085947233/",
    twitter: "https://twitter.com/AtiaOishe",
    discord: "https://discord.com/users/atia_abk",
    foxbat: "https://foxbatintelligence.pages.dev/",
    previousPortfolio: "https://atiaoishi.pages.dev",
  },
  rolePills: [
    {
      icon: "code",
      label: "AI & Software Developer",
    },
    {
      icon: "shield",
      label: "Cybersecurity Explorer",
    },
    {
      icon: "graduation",
      label: "Information & Communication Engineering Student",
    },
  ],
  heroStats: [
    {
      id: "education",
      icon: "graduation",
      title: "3rd Year, 2nd Semester",
      subtitle: "B.Sc. in ICE, BAUET",
      metricLabel: "CGPA",
      metricValue: "3.72",
    },
    {
      id: "projects",
      icon: "laptop",
      title: "6+ Core Projects",
      subtitle: "Real-World Solutions",
    },
    {
      id: "cybersecurity",
      icon: "shield",
      title: "Cybersecurity",
      subtitle: "Security Research & Learning",
    },
    {
      id: "research",
      icon: "flask",
      title: "Research",
      subtitle: "BAUET & LezyLabs",
    },
  ],
  education: [
    {
      degree: "B.Sc. in Information & Communication Engineering (ICE)",
      institution: "Bangladesh Army University of Engineering & Technology (BAUET)",
      period: "Pursuing • 3rd Year, 2nd Semester",
      result: "CGPA 3.72 (up to last semester)",
      highlights: [
        "Active undergraduate researcher in Medical Endoscopy & PPE Computer Vision datasets",
        "Hands-on systems programming across Python, C, C++, Java, SQL, and Linux workstations",
      ],
    },
    {
      degree: "Higher Secondary Certificate (HSC) — Science",
      institution: "Rajshahi Government Women's College",
      period: "2023",
      result: "GPA 5.00 / 5.00",
      highlights: ["Achieved maximum 5.00 GPA in Science division"],
    },
    {
      degree: "Secondary School Certificate (SSC) — Science",
      institution: "Fotepur Bausha High School",
      period: "2021",
      result: "GPA 5.00 / 5.00",
      highlights: ["Achieved maximum 5.00 GPA in Science division"],
    },
  ],
  languages: [
    { language: "Bangla", speaking: "Native", writing: "Native" },
    { language: "English", speaking: "Fluent", writing: "Fluent" },
    { language: "Hindi", speaking: "Conversational", writing: "—" },
    { language: "Urdu", speaking: "Conversational", writing: "—" },
  ],
  references: [
    {
      name: "Partha Pratim Debnath",
      role: "Associate Professor & Head",
      department: "Department of ICE, BAUET",
      email: "parthapratim.ice10@gmail.com",
    },
    {
      name: "Mursheda Nusrat Della",
      role: "Lecturer",
      department: "Department of ICE, BAUET",
      email: "nusratdella.026@bauet.ac.bd",
    },
  ],
} as const;
