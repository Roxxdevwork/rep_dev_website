import { Project, TechItem, TimelineEntry } from "../types";

export const projectsData: Project[] = [
  {
    id: "nexaai",
    title: "NexaAI Dashboard",
    description: "AI-powered SaaS dashboard. Next.js App Router + TypeScript + OpenAI API. Real-time analytics and AI insight panels.",
    tags: ["Next.js", "TypeScript", "OpenAI", "Tailwind"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "edgeviz",
    title: "EdgeViz",
    description: "Real-time data visualization app. React + Edge functions + WebSockets. Live streaming charts for high-frequency data.",
    tags: ["React", "WebSockets", "Edge Computing", "Recharts"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "deploymind",
    title: "DeployMind",
    description: "Automated DevOps tool with AI predictive scaling. Docker + Terraform + LangChain. Reduces infra costs by forecasting traffic spikes.",
    tags: ["Docker", "Terraform", "LangChain", "Python"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  },
  {
    id: "typesafe-cms",
    title: "TypeSafe CMS",
    description: "Headless CMS built entirely in TypeScript. Next.js + Prisma + PostgreSQL. Zero schema drift, full type safety end-to-end.",
    tags: ["Next.js", "Prisma", "PostgreSQL", "tRPC"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com"
  }
];

export const techStackData: TechItem[] = [
  { id: "react", name: "React.js", iconName: "react", category: "Frontend" },
  { id: "nextjs", name: "Next.js", iconName: "nextdotjs", category: "Frontend" },
  { id: "typescript", name: "TypeScript", iconName: "typescript", category: "Frontend" },
  { id: "tailwind", name: "Tailwind CSS", iconName: "tailwindcss", category: "Frontend" },
  
  { id: "nodejs", name: "Node.js", iconName: "nodedotjs", category: "Backend" },
  { id: "postgresql", name: "PostgreSQL", iconName: "postgresql", category: "Backend" },
  { id: "prisma", name: "Prisma", iconName: "prisma", category: "Backend" },
  
  { id: "openai", name: "OpenAI API", iconName: "openai", category: "AI & Tools" },
  { id: "langchain", name: "LangChain", iconName: "langchain", category: "AI & Tools" },
  { id: "docker", name: "Docker", iconName: "docker", category: "AI & Tools" },
  { id: "vercel", name: "Vercel", iconName: "vercel", category: "AI & Tools" },
];

export const timelineData: TimelineEntry[] = [
  {
    id: "2019",
    year: "2019",
    title: "Junior Frontend Developer",
    description: "Built React SPAs, learned component architecture"
  },
  {
    id: "2021",
    year: "2021",
    title: "Mid Fullstack Developer",
    description: "Led API design, introduced TypeScript across projects"
  },
  {
    id: "2022",
    year: "2022",
    title: "Senior Fullstack Engineer",
    description: "Architected multi-tenant SaaS platform on Next.js"
  },
  {
    id: "2023",
    year: "2023",
    title: "AI Integration Lead",
    description: "Integrated OpenAI APIs and LangChain into production apps; earned AI DevOps Forward Deploy Certificate"
  },
  {
    id: "2024",
    year: "2024 - Present",
    title: "Principal Engineer",
    description: "Leading fullstack AI product teams, MLOps, edge computing"
  }
];
