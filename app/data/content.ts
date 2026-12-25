/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO MAKE THE SITE YOURS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything visitors read lives here: your name, bio, projects, skills,
 *  experience, socials and per-page SEO metadata. Routes, the 3D galaxy (each
 *  project gets its own moon), the terminal, sitemap and social cards all
 *  derive from this file.
 *
 *  Real project catalogue lives in ./projects.ts, the tool + writing archive
 *  in ./library.ts.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { projects, projectSlugs } from "./projects.ts";
import type { Project } from "./projects.ts";
export type { Project } from "./projects.ts";
export { projects, projectSlugs };

export const SITE_URL = "https://www.kabirmahmud.xyz";

export type Social = { label: string; handle: string; url: string };

export const profile = {
  name: "Kabir Mahmud",
  shortName: "Kabir",
  initials: "KM",
  role: "Software Architect & Full-Stack Engineer",
  roles: ["Software Architect", "Full-Stack Engineer", "Platform Builder"],
  tagline:
    "I build durable full-stack platforms, interactive developer tools, and technical content systems that scale.",
  location: "Remote · Worldwide",
  timezone: "Async-friendly · flexible timezones",
  availability: "Open to work — architecture, full-stack builds & collaborations",
  email: "talk@kabirmahmud.xyz",
  resumeUrl: "",
  bio: [
    "My engineering work started on Linux systems — Kali and Debian environments where every service, script, and permission had to be understood before it could be trusted. That foundation shaped how I build today: deliberate, hardened, and accountable at every layer.",
    "Since then I have designed modular web platforms end to end: Express backends with clean data modeling, admin dashboards that make content operations boring and reliable, React + Vite frontends with creative motion and 3D texture, and publishing systems engineered for discovery — metadata, RSS, sitemaps, and structured content pipelines.",
    "This site is the working proof. The writing documents what I learn, the projects show what ships, and the 208 tools on the platform are a public workshop — each one built to be genuinely useful, private by design, and fast on any connection.",
    "I care about the details other people skip: error handling, security posture, cache behavior, SEO structure, and the long-term maintainability of everything I touch. If you are building something that needs to be durable rather than just demo-ready, we should talk.",
  ],
  stats: [
    { value: "4+", label: "Years building platforms" },
    { value: "208", label: "Free browser tools" },
    { value: "155", label: "Published guides & docs" },
    { value: "30+", label: "Projects & systems shipped" },
  ],
  socials: [
    { label: "GitHub", handle: "@kabirmahmud", url: "https://github.com/kabirmahmud" },
    { label: "X", handle: "@kabirmahmud", url: "https://x.com/kabirmahmud" },
    { label: "Tools", handle: "kabirmahmud.xyz/tools", url: "https://www.kabirmahmud.xyz/tools" },
  ] satisfies Social[],
};

export type RouteKey =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "tools"
  | "writing"
  | "contact";

export const nav: { label: string; to: string; key: RouteKey }[] = [
  { label: "Home", to: "/", key: "home" },
  { label: "About", to: "/about", key: "about" },
  { label: "Projects", to: "/projects", key: "projects" },
  { label: "Skills", to: "/skills", key: "skills" },
  { label: "Experience", to: "/experience", key: "experience" },
  { label: "Tools", to: "/tools", key: "tools" },
  { label: "Writing", to: "/writing", key: "writing" },
  { label: "Contact", to: "/contact", key: "contact" },
];

export type AboutService = { title: string; body: string; tags: string[] };

/** Page copy that isn't tied to a single project. */
export const pages = {
  about: {
    title: "About",
    eyebrow: "Planet 01 · Biosphere",
    intro:
      "Full-stack engineer focused on production-ready web platforms: clean React architectures, practical Express backends, structural digital publishing, SEO strategy, and interactive interfaces enhanced with creative code libraries.",
    facts: [
      { label: "Based in", value: "Remote · Worldwide" },
      { label: "Experience", value: "4+ years building platforms" },
      { label: "Focus", value: "Architecture · Full-stack · Motion & 3D" },
      { label: "Currently", value: "Building 208 tools · open to work" },
      { label: "Stack", value: "React · Vite · Node.js · Express · MongoDB" },
    ],
    services: [
      {
        title: "Architecture & backend systems",
        body: "System design, Express backends, admin dashboards, data modeling, and production hardening on Node.js and MongoDB.",
        tags: ["Node.js", "Express", "MongoDB", "REST APIs"],
      },
      {
        title: "Interactive frontends & 3D",
        body: "Fast Vite + React interfaces with creative 3D texturing, GSAP motion, and clean component architecture.",
        tags: ["React", "Vite", "Tailwind", "GSAP", "Three.js"],
      },
      {
        title: "Content & publishing systems",
        body: "Technical writing, SEO-structured publishing, RSS/sitemap pipelines, and content systems built to be discovered.",
        tags: ["SEO", "Markdown", "RSS", "Sitemaps"],
      },
      {
        title: "Developer tools & utilities",
        body: "Browser-first utilities, encoders, generators, and interactive tools deployed as fast standalone apps.",
        tags: ["Web Apps", "Local Storage", "Vercel"],
      },
      {
        title: "Admin platforms & dashboards",
        body: "Structured admin panels for posts, projects, media, categories, and analytics with clean role separation.",
        tags: ["Dashboards", "Media", "Analytics"],
      },
      {
        title: "Security & production posture",
        body: "Hardened server configurations, CSP, rate limiting, secure sessions, and Linux/Kali/Debian systems background.",
        tags: ["Linux", "Kali", "Debian", "Hardening"],
      },
    ] satisfies AboutService[],
    principles: [
      {
        title: "Clean boundaries",
        body: "Each system owns its data state, routing structures, local storage engines, and layout components cleanly.",
      },
      {
        title: "Practical stack",
        body: "React, Node.js, Express, MongoDB, and customized Tailwind styling are combined to create lightning-fast user interfaces.",
      },
      {
        title: "Content as infrastructure",
        body: "Blog posts, code snippets, and custom tools are designed to support fast discovery, clean tracking, and ultimate authority.",
      },
      {
        title: "Production posture",
        body: "The system runs on structured module logic, optimized technical assets, error handling pipelines, and solid SEO frameworks.",
      },
    ],
    workingStyle: [
      {
        title: "Documentation-first",
        body: "Architecture decisions, APIs, and runbooks are written down — so the platform survives its builder.",
      },
      {
        title: "Honest scope",
        body: "Clear estimates, early red flags, and no scope-creep surprises at the end of a project.",
      },
      {
        title: "Async-friendly",
        body: "Written communication, deep focus blocks, and timezone-friendly updates — no meetings for meeting's sake.",
      },
      {
        title: "Long-term mindset",
        body: "Maintainable over clever — code that still makes sense to read and run in two years.",
      },
    ],
  },
  skills: {
    title: "Skills",
    eyebrow: "Sector 03 · Asteroid belt",
    intro:
      "A pragmatic stack built from production work, not tutorials — every row below has been shipped, operated, and maintained in the open.",
    radar: [
      { label: "Backend & APIs", value: 0.9 },
      { label: "Frontend & motion", value: 0.88 },
      { label: "Content & SEO", value: 0.92 },
      { label: "Systems & security", value: 0.85 },
    ],
  },
  experience: {
    title: "Experience",
    eyebrow: "Ring 04 · Orbit log",
    intro:
      "From Linux environments to Vercel deployments — a year-by-year log of the systems, tools and platforms I've shipped.",
  },
  contact: {
    title: "Contact",
    eyebrow: "Relay 05 · Outbound signal",
    headline: "Have a project in mind?",
    intro:
      "Architecture, full-stack engineering, content systems, or collaboration — every message is read and answered. No forms, no funnels — just a direct line to my inbox.",
    response: "Usually replies within 24–48 hours.",
  },
};

export type SkillGroup = { title: string; hint: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Backend & APIs",
    hint: "Production services and data layers",
    items: [
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST APIs",
      "Validation & error handling",
      "Rate limiting",
      "Sessions & auth",
    ],
  },
  {
    title: "Frontend & motion",
    hint: "Fast interfaces with creative movement",
    items: [
      "React",
      "Vite",
      "Tailwind CSS",
      "EJS",
      "HTML / CSS / JS",
      "GSAP",
      "Three.js",
      "Canvas & WebGL",
    ],
  },
  {
    title: "Content & SEO",
    hint: "Publishing systems built to be found",
    items: [
      "Technical writing",
      "Markdown",
      "RSS",
      "Sitemaps",
      "Meta & Open Graph",
      "Structured data",
      "Technical SEO",
      "Content architecture",
    ],
  },
  {
    title: "Systems & security",
    hint: "Hardened from the kernel up",
    items: [
      "Linux",
      "Kali",
      "Debian",
      "CSP",
      "Helmet",
      "Rate limiting",
      "Secure sessions",
      "Production hardening",
    ],
  },
  {
    title: "Hosting, ops & tooling",
    hint: "Shipping and keeping it healthy",
    items: [
      "Vercel",
      "Serverless",
      "Cache strategy",
      "Git",
      "Sharp",
      "Multer",
      "Vite",
      "Tailwind CSS",
    ],
  },
];

export type Experience = {
  period: string;
  role: string;
  org: string;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    period: "2025",
    role: "Foundation & Channel Growth",
    org: "Independent · Linux & media systems",
    kind: "Linux · Kali · Debian",
    summary:
      "Established core system backgrounds on Linux environments and launched targeted digital optimization strategies across media networks.",
    highlights: [
      "Built working foundations on Kali and Debian Linux environments.",
      "Launched targeted digital optimization strategies across media networks.",
      "Deployed long-form ambient audio landscapes and indexed initial digital properties.",
    ],
    stack: ["Linux", "Kali", "Debian", "SEO", "Ambient Audio"],
  },
  {
    period: "Early 2026",
    role: "Interactive Systems & Financial Media",
    org: "Wealthwise Starter · Survey Engine",
    kind: "Web apps · content systems",
    summary:
      "Built interactive browser engines and a search-focused financial media platform with programmatic content pipelines.",
    highlights: [
      "Built a standalone Survey Web App engine with local-storage persistence and branching decision trees.",
      "Established the Wealthwise Starter platform for streamlined, search-optimized technical budgeting layouts.",
    ],
    stack: ["Web Apps", "localStorage", "Branching Engines", "Content Systems", "SEO"],
  },
  {
    period: "Mid 2026",
    role: "React, Vercel Stack & Local Commerce",
    org: "Independent · Full-stack & 3D",
    kind: "React · Vite · Vercel",
    summary:
      "Migrated primary frontend infrastructure to performant Vite + React setups on Vercel with integrated 3D and motion libraries.",
    highlights: [
      "Migrated primary frontend infrastructure to highly performant Vite + React on Vercel.",
      "Integrated 3D creative texturing libraries — GSAP and Three.js — across interactive builds.",
      "Managed targeted promotional pipelines for specialized consumer products under local brands.",
    ],
    stack: ["React", "Vite", "Vercel", "GSAP", "Three.js"],
  },
  {
    period: "Late 2026 — Next",
    role: "Deeper tools, deeper motion",
    org: "Public workshop · Open build log",
    kind: "In progress",
    summary:
      "Expanding the tools platform beyond 208 utilities, pushing the 3D and motion work further, and writing more openly about the architecture behind each build.",
    highlights: [
      "Growing the client-side toolbox beyond 208 free utilities.",
      "Pushing interactive 3D and motion experiments further.",
      "Publishing more long-form technical writing about the architecture.",
    ],
    stack: ["Tooling", "3D & Motion", "Technical Writing"],
  },
];

/* ── SEO ──────────────────────────────────────────────────────────────────── */

export type MetaSpec = { title: string; description: string; ogTitle?: string; ogKicker?: string };

export const metaSpecs: Record<RouteKey, MetaSpec> = {
  home: {
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.name} is a software architect and full-stack engineer building production-ready web platforms, 208 free browser tools, and technical content systems. Explore projects, skills, tools and writing.`,
    ogKicker: "Developer Portfolio",
  },
  about: {
    title: `About ${profile.name} — Full-Stack Engineer & Architect`,
    description: `Who ${profile.name} is: a full-stack engineer and software architect building durable platforms, developer tools, and search-friendly publishing systems.`,
    ogKicker: "About",
  },
  projects: {
    title: `Projects & Case Studies — ${profile.name}`,
    description: `Selected work by ${profile.name}: production full-stack platforms, developer tools, privacy-first browser apps, and admin systems — with honest case studies.`,
    ogKicker: "Projects",
  },
  skills: {
    title: `Skills & Stack — ${profile.name}`,
    description: `The tools ${profile.name} works with: Node.js, Express, MongoDB, React, Vite, Tailwind CSS, GSAP, Three.js, SEO and Linux security hardening.`,
    ogKicker: "Skills",
  },
  experience: {
    title: `Experience — ${profile.name}`,
    description: `A year-by-year log of ${profile.name}'s platform work — from Linux systems and interactive web apps to the React + Vercel stack and 208 tools.`,
    ogKicker: "Experience",
  },
  tools: {
    title: `208 Free Browser Tools — ${profile.name}`,
    description: `Explore ${profile.name}'s public workshop: 208 free, private, client-side utilities for text, code, design, security, PDFs, images, SEO, networks and data.`,
    ogKicker: "Tools",
  },
  writing: {
    title: `Technical Writing & Engineering Guides — ${profile.name}`,
    description: `Long-form technical writing by ${profile.name} on architecture, Node.js, MongoDB, security, SEO, Linux, Termux and developer tooling.`,
    ogKicker: "Writing",
  },
  contact: {
    title: `Contact ${profile.name} — Full-Stack Engineer`,
    description: `Get in touch with ${profile.name} about platform architecture, full-stack engineering, content systems and collaborations.`,
    ogKicker: "Contact",
  },
};

export function projectMeta(project: Project): MetaSpec {
  return {
    title: `${project.title} — Case study — ${profile.name}`,
    description: `${project.tagline}. ${project.stack.slice(0, 3).join(", ")} case study by ${profile.name}.`,
    ogKicker: `Project · ${project.year}`,
  };
}

/* ── Terminal shell ───────────────────────────────────────────────────────── */

export const terminal = {
  motd: [
    `${profile.name} — ${profile.role}`,
    "Type `help` to see available commands · Ctrl/⌘+K opens the ship computer.",
  ],
  help: [
    ["help", "show this list"],
    ["ls", "list routes"],
    ["open <route>", "navigate to a route (e.g. open projects)"],
    ["fly <route>", "alias for open"],
    ["cd <route>", "alias for open"],
    ["cat <file>", "read a file: about, resume, skills, contact, projects"],
    ["scan [planet]", "planet dossier (about, projects, skills, experience, contact)"],
    ["explore", "explorer log, visited planets and badge progress"],
    ["palette", "open the ship computer (Ctrl/⌘+K)"],
    ["whoami", "short introduction"],
    ["neofetch", "system + profile summary"],
    ["socials", "list social links"],
    ["clear", "clear the screen"],
    ["exit", "close the terminal"],
  ] as [string, string][],
  whoami: `${profile.name} — ${profile.role}. ${profile.tagline}`,
};
