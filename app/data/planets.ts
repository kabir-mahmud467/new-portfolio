import { experience, pages, profile, projects, skills } from "./content";
import { totalTools, totalArticles } from "./library";

/**
 * Short sci-fi dossiers for the five planets. Shared by the home scanner HUD
 * and the terminal's `scan` command, so both always say the same thing.
 */
export type PlanetKey = "about" | "projects" | "skills" | "experience" | "contact";

export type PlanetDossier = {
  key: PlanetKey;
  index: number;
  name: string;
  route: string;
  color: string;
  className: string;
  note: string;
  readings: [string, string][];
};

const featured = projects.filter((project) => project.featured).length;
const backend = skills[0]?.items.slice(0, 3).join(" · ") ?? "Node.js · Express · MongoDB";
const frontend = skills[1]?.items.slice(0, 3).join(" · ") ?? "React · Vite · Tailwind CSS";
const systems = skills[3]?.items.slice(0, 3).join(" · ") ?? "Linux · CSP · Hardening";
const currentRole = experience[0];

export const PLANETS: PlanetDossier[] = [
  {
    key: "about",
    index: 1,
    name: "About",
    route: "/about",
    color: "#ff5fa8",
    className: "M-Class · Biosphere",
    note: pages.about.intro,
    readings: [
      ["base", profile.location],
      ["focus", "Architecture · Full-stack · Motion & 3D"],
      ["experience", "4+ years building platforms"],
      ["status", "Open to work"],
    ],
  },
  {
    key: "projects",
    index: 2,
    name: "Projects",
    route: "/projects",
    color: "#5f8cff",
    className: "Ringed giant · Shipyard",
    note: `${projects.length} shipped builds orbiting one giant — each project has its own moon and case study.`,
    readings: [
      ["moons", `${projects.length} projects · ${featured} featured`],
      ["latest", `${projects[0]?.title ?? "—"} (${projects[0]?.year ?? "—"})`],
      ["stack", "Node.js · Express · React · Vite"],
      ["workshop", `${totalTools}+ browser tools`],
    ],
  },
  {
    key: "skills",
    index: 3,
    name: "Skills",
    route: "/skills",
    color: "#8b5cf6",
    className: "Crystal world · Asteroid belt",
    note: pages.skills.intro,
    readings: [
      ["backend", backend],
      ["frontend", frontend],
      ["systems", systems],
      ["toolkit", `${skills.reduce((sum, group) => sum + group.items.length, 0)}+ tools mapped`],
    ],
  },
  {
    key: "experience",
    index: 4,
    name: "Experience",
    route: "/experience",
    color: "#28f0ff",
    className: "Ocean world · Orbit log",
    note: pages.experience.intro,
    readings: [
      ["span", "2025 — Present"],
      ["missions", `${experience.length} chapters logged`],
      ["now", currentRole ? `${currentRole.role} · ${currentRole.org}` : "Independent"],
      ["roots", "Linux / Kali / Debian · Vercel"],
    ],
  },
  {
    key: "contact",
    index: 5,
    name: "Contact",
    route: "/contact",
    color: "#3ef2a5",
    className: "Relay world · Outbound signal",
    note: pages.contact.intro,
    readings: [
      ["channel", profile.email],
      ["response", pages.contact.response],
      ["status", "Open to work & collaborations"],
      ["guides", `${totalArticles} published articles`],
    ],
  },
];

export const PLANET_ROUTES = PLANETS.map((planet) => planet.route);

export function planetForRoute(input: string): PlanetDossier | null {
  const clean = `/${input.trim().replace(/^\.?\//, "").replace(/\/+$/, "").toLowerCase()}`;
  return PLANETS.find((planet) => planet.route === clean) ?? null;
}

export function planetForPath(pathname: string): PlanetDossier | null {
  const clean = pathname.replace(/\/+$/, "") || "/";
  return PLANETS.find((planet) => clean === planet.route || clean.startsWith(`${planet.route}/`)) ?? null;
}
