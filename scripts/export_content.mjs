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
  "/contact",
];

const og = [
  {
    file: "home.png",
    label: "DEVELOPER PORTFOLIO",
    headline: profile.name,
    sub: `${profile.role} — I build interfaces that feel alive.`,
    accent: "#ffb347",
    accent2: "#ff2d95",
  },
  {
    file: "about.png",
    label: "ABOUT",
    headline: "Half engineer, half designer.",
    sub: "All in on the details.",
    accent: "#ff2d95",
    accent2: "#8b5cf6",
  },
  {
    file: "projects.png",
    label: "PROJECTS",
    headline: "Selected work",
    sub: "WebGL, realtime data, developer tools and offline-first apps.",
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
    sub: "React · TypeScript · Three.js · WebGL · Performance · Accessibility",
    accent: "#ffb347",
    accent2: "#ff2d95",
  },
  {
    file: "experience.png",
    label: "EXPERIENCE",
    headline: "Six years in orbit",
    sub: "Frontend & creative engineering since 2019.",
    accent: "#28f0ff",
    accent2: "#ff2d95",
  },
  {
    file: "contact.png",
    label: "CONTACT",
    headline: "Have a mission in mind?",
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
