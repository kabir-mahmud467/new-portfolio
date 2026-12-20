import { PLANET_ROUTES } from "~/data/planets";

/**
 * Tiny localStorage-backed explorer log: which planets has this visitor flown
 * to? Visiting all five unlocks the "System Explorer" badge in the terminal.
 */
const STORAGE_KEY = "kabir.explored.v1";
const BADGE_KEY = "kabir.explorer-badge.v1";

function readVisited(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((route): route is string => typeof route === "string" && PLANET_ROUTES.includes(route));
  } catch {
    return [];
  }
}

function writeVisited(routes: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  } catch {
    /* storage unavailable (private mode, etc.) — keep going without it */
  }
}

export function getVisited(): string[] {
  return readVisited();
}

/** Mark the planet a pathname belongs to as explored. Returns true on first visit. */
export function markVisited(pathname: string): boolean {
  if (typeof window === "undefined") return false;
  const clean = pathname.replace(/\/+$/, "") || "/";
  const route = PLANET_ROUTES.find((candidate) => clean === candidate || clean.startsWith(`${candidate}/`));
  if (!route) return false;
  const visited = readVisited();
  if (visited.includes(route)) return false;
  writeVisited([...visited, route]);
  return true;
}

export function allExplored(): boolean {
  return getVisited().length >= PLANET_ROUTES.length;
}

/** True only once, the first time the badge is earned on this device. */
export function claimBadgeAnnouncement(): boolean {
  if (!allExplored()) return false;
  try {
    if (window.localStorage.getItem(BADGE_KEY)) return false;
    window.localStorage.setItem(BADGE_KEY, "1");
    return true;
  } catch {
    return allExplored();
  }
}
