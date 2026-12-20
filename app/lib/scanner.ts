/**
 * Planet scanner state shared between the DOM HUD and the WebGL scene.
 * Kept in a tiny external store (not React context) so the R3F render loop and
 * the hover hotspots can read/write it without crossing reconcilers.
 */
import { PLANETS } from "~/data/planets";

export type ScannerState = { open: boolean; route: string | null };

const ROUTES = PLANETS.map((planet) => planet.route);

let state: ScannerState = { open: false, route: null };
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

export function subscribeScanner(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getScanner(): ScannerState {
  return state;
}

export function openScanner(route?: string) {
  const nextRoute = route && ROUTES.includes(route) ? route : (state.route ?? ROUTES[0]);
  if (state.open && state.route === nextRoute) return;
  state = { open: true, route: nextRoute };
  emit();
}

export function closeScanner() {
  if (!state.open) return;
  state = { open: false, route: state.route };
  emit();
}

export function toggleScanner() {
  if (state.open) closeScanner();
  else openScanner();
}

export function setScanRoute(route: string) {
  if (!state.open || state.route === route || !ROUTES.includes(route)) return;
  state = { ...state, route };
  emit();
}

export function cycleScanRoute(direction: 1 | -1) {
  if (!state.open) return;
  const current = ROUTES.indexOf(state.route ?? ROUTES[0]);
  const next = (current + direction + ROUTES.length) % ROUTES.length;
  state = { ...state, route: ROUTES[next] };
  emit();
}
