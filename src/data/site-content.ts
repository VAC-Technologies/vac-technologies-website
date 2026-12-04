export const COMPANY_INFO = {
  name: "VAC Technologies",
  shortName: "VAC",
  tagline: "Software Development and Product Innovation Company",
  motto: "Knowing something is better than nothing.",
  location: "Karnataka, India",
  email: "vac.technologies.01@gmail.com",
  phone: "7353419383",
  phoneHref: "tel:+917353419383",
  websiteUrl: "https://vac-technologies-website-qwk4.vercel.app",
  websiteLabel: "vac-technologies-website-qwk4.vercel.app",
  githubUrl: "https://github.com/VAC-Technologies",
  githubHandle: "github.com/VAC-Technologies",
  copyrightYear: 2026,
} as const;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export interface ServiceItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  iconName: "smartphone" | "cpu" | "rocket";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "mobile",
    tag: "Mobile Engineering",
    title: "Cross-Platform Mobile Development",
    description:
      "High-performance Android & iOS applications built with Flutter & Dart from a clean, maintainable codebase.",
    iconName: "smartphone",
  },
  {
    id: "python-ai",
    tag: "Data & Automation",
    title: "Python & AI Engineering",
    description:
      "Custom backends, REST APIs, workflow automation, and practical machine learning solutions built for real workloads.",
    iconName: "cpu",
  },
  {
    id: "mvp",
    tag: "Zero-to-One",
    title: "MVP & Product Innovation",
    description:
      "Rapid prototyping, full-stack web apps, and scalable cloud architecture tailored for startups and growing businesses.",
    iconName: "rocket",
  },
];

export interface ProjectItem {
  id: string;
  category: string;
  title: string;
  description: string;
  tags: string[];
  repoUrl: string;
  diagramType: "transit" | "engine";
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "kkrtc",
    category: "MOBILE APPLICATION",
    title: "KKRTC Transit Utility",
    description:
      "Mobile-first commuter and route lookup application engineered in Dart and Flutter for responsive performance across Android and iOS.",
    tags: ["Dart", "Flutter", "Mobile", "Transit"],
    repoUrl: "https://github.com/VAC-Technologies/KKRTC",
    diagramType: "transit",
  },
  {
    id: "technova",
    category: "AUTOMATION & BACKEND",
    title: "Technova Platform",
    description:
      "Modular Python-driven software platform for technical workflows, architected for resilient backend automation and rapid extensibility.",
    tags: ["Python", "Automation", "Backend", "Modular"],
    repoUrl: "https://github.com/VAC-Technologies/Technova",
    diagramType: "engine",
  },
];

export interface WorkflowStep {
  step: string;
  title: string;
  description: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    step: "01",
    title: "Discover & Scope",
    description:
      "We align on business goals, core user workflows, technical constraints, and a realistic first release milestone.",
  },
  {
    step: "02",
    title: "Architect & Build",
    description:
      "Clean modular architecture, iterative engineering sprints, and transparent working demos across mobile, backend, and web.",
  },
  {
    step: "03",
    title: "Deploy & Scale",
    description:
      "Automated CI/CD releases, observability, and a resilient cloud foundation engineered to grow with demand.",
  },
];

export interface TechTile {
  name: string;
  category: string;
}

export const TECH_STACK: TechTile[] = [
  { name: "Dart", category: "Language" },
  { name: "Flutter", category: "Cross-Platform UI" },
  { name: "Python", category: "Core Backend & AI" },
  { name: "FastAPI", category: "Async REST APIs" },
  { name: "React / Next.js", category: "Web Engineering" },
  { name: "Firebase", category: "Realtime & Auth" },
  { name: "PostgreSQL", category: "Relational Data" },
  { name: "Git / GitHub", category: "CI/CD & Open Source" },
];

export interface AboutPrinciple {
  title: string;
  description: string;
}

export const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    title: "Client Engineering + Product Lab",
    description:
      "We pair dedicated client delivery with internal R&D—shipping real-world utilities and reusable platforms in the open.",
  },
  {
    title: "Architecture Before Velocity",
    description:
      "Maintainable schemas, typed interfaces, and clear module boundaries ensure rapid iterations never turn into technical debt.",
  },
  {
    title: "Pragmatic Full-Stack Ownership",
    description:
      "From Karnataka to global teams, we take accountability across mobile UX, backend APIs, data pipelines, and cloud deployment.",
  },
];

export const PROJECT_TYPES = [
  "Mobile App",
  "Python / AI Solution",
  "Web MVP",
  "Product Partnership",
] as const;

export const BUDGET_TIMELINES = [
  "Discovery / Prototype (2–4 weeks)",
  "MVP Launch (1–2 months)",
  "Full Product Build (3+ months)",
  "Ongoing Engineering Retainer",
] as const;
