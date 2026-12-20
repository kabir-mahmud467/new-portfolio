/** Tiny event bus so any component can open the terminal without prop drilling. */
export const TERMINAL_OPEN_EVENT = "portfolio:terminal-open";

export function requestTerminal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(TERMINAL_OPEN_EVENT));
  }
}
