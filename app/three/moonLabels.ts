import type { Object3D } from "three";

/** Shared registry: orbiting moon meshes (WebGL) and their DOM click targets. */
export const moonRefs = new Map<string, Object3D>();
export const moonDomRefs = new Map<string, HTMLElement>();

let hovered: string | null = null;
const hoverListeners = new Set<() => void>();

export function setMoonHover(slug: string | null) {
  if (hovered === slug) return;
  hovered = slug;
  hoverListeners.forEach((listener) => listener());
}

export function subscribeMoonHover(listener: () => void) {
  hoverListeners.add(listener);
  return () => {
    hoverListeners.delete(listener);
  };
}

export function getMoonHover() {
  return hovered;
}
