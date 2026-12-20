import { experience, pages, profile, projects, skills } from "./content";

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
const stackTop = skills[1]?.items.slice(0, 3).join(" · ") ?? "React · TypeScript";
const threeD = skills[2]?.items.slice(0, 3).join(" · ") ?? "Three.js · WebGL";
const craft = skills[4]?.items.slice(0, 3).join(" · ") ?? "Performance · Accessibility";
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
      ["focus", "Frontend · WebGL · Design systems"],
      ["experience", "6+ years shipping"],
      ["speaks", "English · Hindi · Kannada"],
    ],
  },
  {
    key: "projects",
    index: 2,
    name: "Projects",
    route: "/projects",
    color: "#5f8cff",
    className: "Ringed giant · Shipyard",
    note: "Six case studies orbiting one ring — moons you can fly to individually.",
    readings: [
      ["moons", `${projects.length} case studies · ${featured} featured`],
      ["latest", `${projects[0]?.title ?? "—"} (${projects[0]?.year ?? "—"})`],
      ["stack", "Three.js · React · TypeScript"],
      ["signal", "Featured on a WebGL showcase"],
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
      ["core", stackTop],
      ["3d", threeD],
      ["craft", craft],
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
      ["span", `${experience[experience.length - 1]?.period.split("—")[0]?.trim() ?? "2015"} — Present`],
      ["missions", `${experience.length} roles & chapters`],
      ["now", currentRole ? `${currentRole.role} · ${currentRole.org}` : "Independent"],
      ["before", "Nebula Labs · Orbital Studio · Pixel Forge"],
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
      ["status", "Open to senior & creative roles"],
      ["base", `${profile.location} · ${profile.timezone}`],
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
