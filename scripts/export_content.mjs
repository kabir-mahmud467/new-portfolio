// Exports the content module as plain JSON so the Python asset generator can
// build OG cards, the sitemap, robots.txt and the touch icon from one source.
// Usage: node scripts/export_content.mjs
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import {
  SITE_URL,
  metaSpecs,
  profile,
  projects,
  pages,
} from "../app/data/content.ts";

const here = dirname(fileURLToPath(import.meta.url));
const siteUrl = (process.env.VITE_SITE_URL || SITE_URL).replace(/\/+$/, "");

const publicPaths = [
  "/",
  "/about",
  "/projects",
  ...projects.map((project) => `/projects/${project.slug}`),
  "/skills",
  "/experience",
  "/tools",
  "/writing",
  "/contact",
];

const og = [
  {
    file: "home.png",
    label: "DEVELOPER PORTFOLIO",
    headline: profile.name,
    sub: `${profile.role} — full-stack platforms, tools and writing that scale.`,
    accent: "#ffb347",
    accent2: "#ff2d95",
  },
  {
    file: "about.png",
    label: "ABOUT",
    headline: "A builder who ships the whole stack.",
    sub: "From Linux systems to Vercel deployments.",
    accent: "#ff2d95",
    accent2: "#8b5cf6",
  },
  {
    file: "projects.png",
    label: "PROJECTS",
    headline: "Shipped builds",
    sub: "Full-stack platforms, browser tools and publishing systems.",
    accent: "#28f0ff",
    accent2: "#8b5cf6",
  },
  ...projects.map((project) => ({
    file: `projects-${project.slug}.png`,
    label: `CASE STUDY · ${project.year}`,
    headline: project.title,
    sub: project.tagline,
    accent: project.accent,
    accent2: "#28f0ff",
  })),
  {
    file: "skills.png",
    label: "SKILLS & STACK",
    headline: "Tools of the trade",
    sub: "Node.js · Express · MongoDB · React · Vite · Tailwind · Three.js · Linux",
    accent: "#ffb347",
    accent2: "#ff2d95",
  },
  {
    file: "experience.png",
    label: "EXPERIENCE",
    headline: "From Linux roots to production platforms",
    sub: "2025 — present · architecture, full-stack & motion.",
    accent: "#28f0ff",
    accent2: "#ff2d95",
  },
  {
    file: "tools.png",
    label: "TOOLS",
    headline: "208 browser tools",
    sub: "Free, private, client-side utilities — no signup, no uploads.",
    accent: "#ffb347",
    accent2: "#28f0ff",
  },
  {
    file: "writing.png",
    label: "WRITING",
    headline: "155 technical guides",
    sub: "Architecture · backend · security · SEO · Linux · Termux.",
    accent: "#8b5cf6",
    accent2: "#ff2d95",
  },
  {
    file: "contact.png",
    label: "CONTACT",
    headline: "Have a project in mind?",
    sub: profile.email,
    accent: "#ff2d95",
    accent2: "#28f0ff",
  },
];

const manifest = {
  siteUrl,
  generatedAt: new Date().toISOString().slice(0, 10),
  paths: publicPaths,
  og,
  name: profile.name,
  brand: profile.name.toUpperCase().replace(/\s+/g, "."),
  initials: profile.initials,
  titles: { ...Object.fromEntries(Object.entries(metaSpecs).map(([key, value]) => [key, value.title])) },
  aboutEyebrow: pages.about.eyebrow,
};

writeFileSync(join(here, ".content.json"), JSON.stringify(manifest, null, 2));
console.log(`[export] wrote scripts/.content.json (${og.length} OG cards, ${publicPaths.length} URLs)`);
