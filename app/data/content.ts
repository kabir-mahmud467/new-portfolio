/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  EDIT THIS FILE TO MAKE THE SITE YOURS
 * ─────────────────────────────────────────────────────────────────────────────
 *  Everything visitors read lives here: your name, bio, projects, skills,
 *  experience, socials and per-page SEO metadata. Routes, the 3D galaxy (each
 *  project gets its own moon), the terminal, sitemap and social cards all
 *  derive from this file.
 *
 *  Text wrapped in «guillemets» or marked TODO is a placeholder — swap it out.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const SITE_URL = "https://kabirmahmud.xyz";

export type Social = { label: string; handle: string; url: string };

export const profile = {
  name: "Kabir Mahmud",
  shortName: "Kabir",
  initials: "KM",
  role: "Creative Developer",
  roles: ["Creative Developer", "3D Web Engineer", "Interface Architect"],
  tagline:
    "I build fast, expressive interfaces where motion, 3D and clean engineering meet.",
  location: "Bengaluru, India",
  timezone: "IST · UTC+5:30",
  availability: "Open to senior frontend & creative engineering roles",
  email: "hello@kabirmahmud.xyz", // TODO: confirm this is the inbox you want public
  resumeUrl: "", // TODO: optional — put resume.pdf in /public and set this to "/resume.pdf"
  bio: [
    "I'm a frontend engineer who treats the browser like a canvas and a compiler like a craft. For the last six years I've shipped interfaces that are equal parts fast, accessible and a little bit unforgettable.",
    "My sweet spot is the seam between design and engineering: real-time 3D with WebGL, motion systems that respect `prefers-reduced-motion`, design systems that scale, and performance budgets that are treated as features, not afterthoughts.",
    "Away from the keyboard I'm usually rebuilding mechanical keyboards, reading about orbital mechanics, or losing to my own high scores in side projects.",
  ],
  stats: [
    { value: "6+", label: "Years shipping" },
    { value: "30+", label: "Projects delivered" },
    { value: "98", label: "Avg. Lighthouse" },
    { value: "12", label: "Open-source repos" },
  ],
  socials: [
    { label: "GitHub", handle: "@kabirmahmud", url: "https://github.com/kabirmahmud" },
    { label: "LinkedIn", handle: "in/kabirmahmud", url: "https://linkedin.com/in/kabirmahmud" },
    { label: "X", handle: "@kabirmahmud", url: "https://x.com/kabirmahmud" },
    { label: "Read.cv", handle: "kabirmahmud", url: "https://read.cv/kabirmahmud" },
  ] satisfies Social[],
};

export type RouteKey =
  | "home"
  | "about"
  | "projects"
  | "skills"
  | "experience"
  | "contact";

export const nav: { label: string; to: string; key: RouteKey }[] = [
  { label: "Home", to: "/", key: "home" },
  { label: "About", to: "/about", key: "about" },
  { label: "Projects", to: "/projects", key: "projects" },
  { label: "Skills", to: "/skills", key: "skills" },
  { label: "Experience", to: "/experience", key: "experience" },
  { label: "Contact", to: "/contact", key: "contact" },
];

/** Page copy that isn't tied to a single project. */
export const pages = {
  about: {
    title: "About",
    eyebrow: "Planet 01 · Biosphere",
    intro:
      "Engineer by training, designer by obsession. I care about how things feel at 60fps and how they read at 3am with a screen reader on.",
    facts: [
      { label: "Based in", value: "Bengaluru, India" },
      { label: "Timezone", value: "IST · UTC+5:30" },
      { label: "Focus", value: "Frontend · WebGL · Design systems" },
      { label: "Currently", value: "Independent · open to staff roles" },
      { label: "Speaking", value: "English, Hindi, Kannada" },
    ],
    principles: [
      {
        title: "Performance is a feature",
        body: "Every interaction gets a budget. If a 3D flourish costs the LCP, it waits until after first paint — or it doesn't ship.",
      },
      {
        title: "Motion with manners",
        body: "Animation should explain, not decorate. Everything respects `prefers-reduced-motion` and falls back to static, readable content.",
      },
      {
        title: "Accessible by construction",
        body: "Semantics first, keyboard paths for everything, contrast checked. A portfolio that only works with a mouse isn't finished.",
      },
      {
        title: "Details compound",
        body: "Focus rings, empty states, loading skeletons, sensible error copy — the unglamorous bits are where trust is built.",
      },
    ],
  },
  skills: {
    title: "Skills",
    eyebrow: "Sector 03 · Asteroid belt",
    intro:
      "The toolkit I reach for most. I'd rather go deep on a small set of tools than collect logos — but I'm always auditioning new ones.",
    radar: [
      { label: "Frontend architecture", value: 0.95 },
      { label: "WebGL / Three.js", value: 0.86 },
      { label: "Motion & interaction", value: 0.9 },
      { label: "Performance", value: 0.92 },
      { label: "Accessibility", value: 0.84 },
      { label: "Design systems", value: 0.88 },
    ],
  },
  experience: {
    title: "Experience",
    eyebrow: "Ring 04 · Orbit log",
    intro:
      "Six years of shipping on teams large and small, plus the occasional solo expedition.",
  },
  contact: {
    title: "Contact",
    eyebrow: "Relay 05 · Outbound signal",
    headline: "Have a mission in mind?",
    intro:
      "I'm open to senior frontend and creative engineering roles, selective freelance builds, and interesting collaborations. No backend here — this form-free page talks straight to my inbox.",
    response: "Usually replies within one Earth day.",
  },
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  team: string;
  accent: string;
  stack: string[];
  summary: string;
  problem: string;
  approach: string[];
  outcome: string[];
  links: { live?: string; repo?: string; caseStudy?: string };
  featured: boolean;
  /** Visual for the project's moon in the 3D galaxy. */
  moon: { color: string; glow: string; radius: number; orbit: number; speed: number; tilt: number };
};

export const projects: Project[] = [
  {
    slug: "neon-runner",
    title: "Neon Runner",
    tagline: "A 60fps endless racer that runs in a browser tab",
    year: "2025",
    role: "Solo build · concept, design, engineering",
    team: "Solo",
    accent: "#ff2d95",
    stack: ["Three.js", "TypeScript", "WebGL", "Vite", "Web Audio"],
    summary:
      "An endless neon highway racer rendered entirely with procedural geometry — no model downloads, no texture files, under 180 KB of JS for the whole game.",
    problem:
      "Browser racing games usually drown in assets: multi-megabyte models, sprite atlases and audio files that stall the first frame. I wanted the opposite — a game that feels arcade-loud yet loads like a text page.",
    approach: [
      "Built the entire city from instanced boxes and emissive strips, so the whole track is one draw call.",
      "Wrote a small custom physics loop for drift, boost and near-miss combos instead of pulling in a physics engine.",
      "Generated the synth soundtrack in the browser with Web Audio oscillators — zero audio downloads.",
      "Adapted quality on the fly: DPR, fog distance and bloom are tuned against measured frame time.",
    ],
    outcome: [
      "Holds 60fps on a 2020 mid-range Android at 1.5× DPR.",
      "Initial load is under 180 KB of JavaScript and zero image assets.",
      "Front page of a WebGL community showcase; 4.2k plays in the first month.",
    ],
    links: { live: "https://example.com/neon-runner", repo: "https://github.com/kabirmahmud/neon-runner" }, // TODO: real links
    featured: true,
    moon: { color: "#ff5aa8", glow: "#ff2d95", radius: 0.42, orbit: 5.6, speed: 0.24, tilt: 0.35 },
  },
  {
    slug: "orbit-dashboard",
    title: "Orbit Analytics",
    tagline: "Realtime telemetry for fleets of delivery drones",
    year: "2024",
    role: "Lead frontend · design system & data visualisation",
    team: "4 engineers · 1 designer",
    accent: "#28f0ff",
    stack: ["React", "TypeScript", "WebSockets", "D3", "Tailwind CSS"],
    summary:
      "A mission-control dashboard that keeps operators oriented across forty live drones without ever dropping a frame or drowning them in numbers.",
    problem:
      "Operators were juggling three tools to follow one flight. The legacy dashboard pushed forty updates a second into a table and became unreadable precisely when something went wrong.",
    approach: [
      "Separated the data transport from the render layer so high-frequency socket messages are batched into a 10 Hz UI cadence.",
      "Designed a map-first layout with a persistent alert rail ordered by operational urgency, not arrival time.",
      "Built the charting primitives in-house so every visual shares one color token scale and keyboard-navigable tooltips.",
      "Introduced a design system with visual regression tests, cutting new-screen build time in half.",
    ],
    outcome: [
      "Time-to-acknowledge a critical alert dropped from ~40s to under 9s in usability tests.",
      "Interaction latency stays under 16ms with 40 concurrent streams.",
      "Adopted by two other internal teams as their dashboard foundation.",
    ],
    links: { live: "https://example.com/orbit", repo: "https://github.com/kabirmahmud/orbit-dashboard" }, // TODO
    featured: true,
    moon: { color: "#7fe9ff", glow: "#28f0ff", radius: 0.5, orbit: 6.4, speed: 0.19, tilt: 0.2 },
  },
  {
    slug: "inkwell",
    title: "Inkwell",
    tagline: "Offline-first collaborative markdown that never loses a keystroke",
    year: "2025",
    role: "Founding engineer · product & frontend",
    team: "2 engineers",
    accent: "#a78bfa",
    stack: ["React", "Yjs", "IndexedDB", "Service Workers", "Web Crypto"],
    summary:
      "A local-first writing app where every document is a CRDT, edits sync peer-to-peer when online, and nothing is ever uploaded to a server you don't control.",
    problem:
      "Writers on flaky connections kept losing drafts to failed saves. Existing collaborative editors were either cloud-only or too complex to self-host.",
    approach: [
      "Modelled every document as a Yjs CRDT persisted to IndexedDB, giving instant local writes and conflict-free merges.",
      "Synced peers through a tiny WebRTC signalling layer, with end-to-end encryption derived from a link fragment.",
      "Built a block-based editor on top of `contenteditable` with careful IME and undo handling.",
      "Queued exports and sharing as background tasks so the typing experience never blocks.",
    ],
    outcome: [
      "Zero data-loss reports across 300+ beta writers over three months.",
      "Cold open to interactive in 0.9s on a mid-range laptop; works fully offline.",
      "Open-sourced the sync layer; 900+ GitHub stars and 14 contributors.",
    ],
    links: { live: "https://example.com/inkwell", repo: "https://github.com/kabirmahmud/inkwell" }, // TODO
    featured: true,
    moon: { color: "#c4b5fd", glow: "#8b5cf6", radius: 0.36, orbit: 4.8, speed: 0.3, tilt: 0.5 },
  },
  {
    slug: "shipyard-cli",
    title: "Shipyard CLI",
    tagline: "Zero-config preview deploys from your terminal",
    year: "2023",
    role: "Creator & maintainer",
    team: "Solo + community",
    accent: "#34d399",
    stack: ["Node.js", "TypeScript", "Clipanion", "Docker", "GitHub Actions"],
    summary:
      "A developer CLI that detects your framework, builds a container, and hands back a shareable preview URL in one command — with human-readable logs.",
    problem:
      "Preview environments were the most reliable source of deploy-day friction: stale configs, missing env vars, cryptic build logs. Small teams needed a paved road without a platform team.",
    approach: [
      "Auto-detected 14 frameworks from lockfiles and config, generating build plans with zero YAML.",
      "Streamed structured build logs with the failing step highlighted and a suggested fix attached.",
      "Added `shipyard doctor` to diff local env against the remote environment and catch drift before deploying.",
      "Kept the plugin API under 30 lines so contributors could add a framework in an afternoon.",
    ],
    outcome: [
      "1.8k weekly downloads and used by 40+ repositories in its first year.",
      "Median deploy time down from 6m 40s to 2m 10s thanks to layer caching.",
      "14 community-contributed framework adapters.",
    ],
    links: { repo: "https://github.com/kabirmahmud/shipyard-cli" }, // TODO
    featured: false,
    moon: { color: "#6ee7b7", glow: "#10b981", radius: 0.4, orbit: 5.9, speed: 0.22, tilt: 0.42 },
  },
  {
    slug: "lumen-ui",
    title: "Lumen UI",
    tagline: "An accessible, motion-aware component library",
    year: "2022",
    role: "Co-maintainer · primitives and docs",
    team: "3 maintainers",
    accent: "#ffb347",
    stack: ["React", "Radix Primitives", "Tailwind CSS", "Storybook", "Vitest"],
    summary:
      "Forty headless-friendly components with sensible motion defaults, automatic colour-contrast checks and docs that show the wrong way next to the right way.",
    problem:
      "Teams kept rebuilding the same dialog, combobox and toast — each time shipping a slightly different set of accessibility bugs and animations that ignored reduced-motion settings.",
    approach: [
      "Wrapped unstyled, battle-tested primitives with a token-driven style layer that can be fully ejected.",
      "Made every transition opt-in and automatically disabled under `prefers-reduced-motion`.",
      "Added axe checks and visual snapshots to each component's Storybook stories in CI.",
      "Wrote migration recipes for the three most common legacy libraries.",
    ],
    outcome: [
      "Adopted by 9 product teams; bundle size per page dropped ~35% versus the previous kit.",
      "WCAG 2.2 AA audit passed with zero critical findings.",
      "Docs site averages 99 Lighthouse accessibility across all component pages.",
    ],
    links: { live: "https://example.com/lumen-ui", repo: "https://github.com/kabirmahmud/lumen-ui" }, // TODO
    featured: false,
    moon: { color: "#ffd18c", glow: "#ffb347", radius: 0.34, orbit: 4.5, speed: 0.34, tilt: 0.28 },
  },
  {
    slug: "echo-notes",
    title: "Echo Notes",
    tagline: "A field journal PWA for researchers with no signal",
    year: "2024",
    role: "Frontend & offline architecture",
    team: "2 engineers · 1 researcher",
    accent: "#f472b6",
    stack: ["React", "Vite PWA", "IndexedDB", "MapLibre", "Workbox"],
    summary:
      "An offline-first note-taking PWA for field researchers: geo-tagged voice memos, photo notes and sketches that sync quietly when a connection returns.",
    problem:
      "Field researchers work for days without connectivity. Notes scattered across voice memos and camera rolls were hard to reconcile with locations once they got back to base.",
    approach: [
      "Designed every write to land in IndexedDB first with an append-only outbox for background sync.",
      "Used the Background Sync API with a graceful foreground fallback and clear per-item sync states.",
      "Built an offline map style with cached vector tiles and a download-manager for upcoming trips.",
      "Compressed photos and voice notes on-device with WebCodecs before they ever hit the network.",
    ],
    outcome: [
      "Works fully offline for 30+ days of notes without hiccups.",
      "Sync conflicts resolved automatically; manual reconciliation dropped to nearly zero.",
      "Used by two university research groups in the first semester.",
    ],
    links: { live: "https://example.com/echo-notes", repo: "https://github.com/kabirmahmud/echo-notes" }, // TODO
    featured: false,
    moon: { color: "#f9a8d4", glow: "#ec4899", radius: 0.38, orbit: 6.9, speed: 0.17, tilt: 0.55 },
  },
];

export const projectSlugs = projects.map((p) => p.slug);

export type SkillGroup = { title: string; hint: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    title: "Languages",
    hint: "Fluent in the building blocks",
    items: ["TypeScript", "JavaScript (ES2023+)", "HTML", "CSS", "Python", "Go", "SQL", "GLSL"],
  },
  {
    title: "Frontend",
    hint: "Where I spend most of my day",
    items: [
      "React 19",
      "React Router",
      "Vite",
      "Tailwind CSS",
      "TanStack Query",
      "Zustand",
      "Motion / GSAP",
      "Web Components",
    ],
  },
  {
    title: "3D & Creative",
    hint: "The fun part",
    items: ["Three.js", "React Three Fiber", "WebGL / WebGPU", "Shaders", "Blender", "Canvas 2D", "Web Audio"],
  },
  {
    title: "Platform & Tooling",
    hint: "Shipping and keeping it healthy",
    items: ["Node.js", "Postgres", "Redis", "Docker", "GitHub Actions", "Vercel", "Playwright", "Vitest"],
  },
  {
    title: "Craft",
    hint: "What separates good from done",
    items: [
      "Web performance",
      "Accessibility (WCAG 2.2)",
      "Design systems",
      "Technical SEO",
      "Interaction design",
      "Code review & mentoring",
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
    period: "2024 — Present",
    role: "Independent Creative Developer",
    org: "Self-employed",
    kind: "Remote · Worldwide",
    summary:
      "Partnering with product teams and studios on high-craft frontends — especially launches where motion, 3D and performance are part of the story.",
    highlights: [
      "Shipped 8 launch sites and interactive product tours with 90+ Lighthouse scores.",
      "Built reusable WebGL hero systems that product teams can reconfigure without a developer.",
      "Advised two startups on frontend architecture and design-system foundations.",
    ],
    stack: ["React", "Three.js", "React Router", "Vercel"],
  },
  {
    period: "2023 — 2024",
    role: "Senior Frontend Engineer",
    org: "Nebula Labs",
    kind: "Series B · 120 people",
    summary:
      "Owned the web experience for a realtime data product: design system, charting layer and the performance culture around them.",
    highlights: [
      "Led the dashboard rewrite that cut time-to-interactive from 4.8s to 1.3s.",
      "Introduced a shared component library used by four squads.",
      "Mentored three engineers; ran a weekly frontend craft session.",
    ],
    stack: ["React", "TypeScript", "WebSockets", "Tailwind CSS"],
  },
  {
    period: "2021 — 2023",
    role: "Frontend Engineer",
    org: "Orbital Studio",
    kind: "Agency · 30 people",
    summary:
      "Built award-shortlisted marketing sites and interactive experiences for consumer and fintech clients.",
    highlights: [
      "Delivered 12 client sites, four of them featuring bespoke WebGL.",
      "Created the studio's starter kit for animated, accessible landing pages.",
      "Ran performance audits that became part of every project's definition of done.",
    ],
    stack: ["React", "Next.js", "GSAP", "Three.js", "Sanity"],
  },
  {
    period: "2019 — 2021",
    role: "UI Engineer",
    org: "Pixel Forge",
    kind: "Product studio",
    summary:
      "Turned design systems into production code for early-stage products and learned to love the unglamorous details.",
    highlights: [
      "Rebuilt a legacy jQuery admin as a typed React app with 80% test coverage.",
      "Drove the adoption of Storybook and visual regression testing across the studio.",
    ],
    stack: ["JavaScript", "React", "Sass", "Storybook"],
  },
  {
    period: "2015 — 2019",
    role: "B.Tech, Computer Science",
    org: "National Institute of Technology",
    kind: "Graduated with honours",
    summary:
      "Focused on computer graphics and human-computer interaction. Built the department's first student-run web lab.",
    highlights: ["Final-year thesis: real-time stylised rendering in WebGL."],
    stack: [],
  },
];

/* ── SEO ──────────────────────────────────────────────────────────────────── */

export type MetaSpec = { title: string; description: string; ogTitle?: string; ogKicker?: string };

export const metaSpecs: Record<RouteKey, MetaSpec> = {
  home: {
    title: `${profile.name} — ${profile.role}`,
    description: `${profile.name} is a creative developer building fast, accessible, interactive web experiences with React, TypeScript and WebGL. Explore projects and skills.`,
    ogKicker: "Developer Portfolio",
  },
  about: {
    title: `About — ${profile.name}`,
    description: `Who ${profile.name} is, how they work and what they believe about performance, motion and accessibility on the web.`,
    ogKicker: "About",
  },
  projects: {
    title: `Projects — ${profile.name}`,
    description: `Selected work by ${profile.name}: interactive WebGL experiences, realtime dashboards, developer tools and accessible design systems.`,
    ogKicker: "Projects",
  },
  skills: {
    title: `Skills & Stack — ${profile.name}`,
    description: `The tools ${profile.name} reaches for: React, TypeScript, Three.js, WebGL, design systems, performance and accessibility.`,
    ogKicker: "Skills",
  },
  experience: {
    title: `Experience — ${profile.name}`,
    description: `Six years of frontend and creative engineering — roles, impact and highlights from ${profile.name}'s career.`,
    ogKicker: "Experience",
  },
  contact: {
    title: `Contact — ${profile.name}`,
    description: `Get in touch with ${profile.name} about senior frontend roles, creative engineering projects and collaborations.`,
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
