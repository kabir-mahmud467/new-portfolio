/** Tiny event bus so any component can open the terminal without prop drilling. */
export const TERMINAL_OPEN_EVENT = "portfolio:terminal-open";

export function requestTerminal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(TERMINAL_OPEN_EVENT));
  }
}

/** Open the ship-computer command palette (Ctrl/⌘+K). */
export const PALETTE_OPEN_EVENT = "portfolio:palette-open";

export function requestPalette() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PALETTE_OPEN_EVENT));
  }
}
