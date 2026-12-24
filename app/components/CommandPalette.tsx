import { useEffect, useMemo, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { useNavigate } from "react-router";
import { nav, profile, projects } from "~/data/content";
import { openScanner } from "~/lib/scanner";
import { requestTerminal } from "~/lib/terminalBus";

type PaletteItem = {
  id: string;
  group: string;
  title: string;
  hint: string;
  glyph: string;
  /** Internal route to fly to. */
  to?: string;
  /** External / mailto link. */
  href?: string;
  /** Or a one-off action. */
  action?: () => void;
  /** Extra search keywords. */
  keywords?: string;
};

const ROUTE_HINTS: Record<string, string> = {
  "/": "Orbital map · sun and five planets",
  "/about": "Biosphere · who I am and how I work",
  "/projects": "Ringed giant · case studies and moons",
  "/skills": "Crystal world · tools of the trade",
  "/experience": "Ocean world · orbit log and roles",
  "/tools": "Public workshop · 208 free browser tools",
  "/writing": "Long-form archive · 155 technical guides",
  "/contact": "Relay world · send a signal",
};

/**
 * Ship-computer command palette: Ctrl/⌘+K opens a quick-jump lens over every
 * route, case study and link. Fully keyboard driven.
 */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = "palette-list";

  const items = useMemo<PaletteItem[]>(() => {
    const routes: PaletteItem[] = nav.map((item) => ({
      id: `route:${item.to}`,
      group: "Routes",
      title: item.label,
      hint: ROUTE_HINTS[item.to] ?? "",
      glyph: item.to === "/" ? "☉" : "◉",
      to: item.to,
      keywords: item.key,
    }));

    const studies: PaletteItem[] = projects.map((project) => ({
      id: `project:${project.slug}`,
      group: "Case studies",
      title: project.title,
      hint: `${project.tagline} · ${project.year}`,
      glyph: "◐",
      to: `/projects/${project.slug}`,
      keywords: `${project.stack.join(" ")} project ${project.role}`,
    }));

    const links: PaletteItem[] = [
      {
        id: "link:email",
        group: "Links",
        title: "Email Kabir",
        hint: profile.email,
        glyph: "✉",
        href: `mailto:${profile.email}`,
        keywords: "contact mail hire",
      },
      {
        id: "link:tools-site",
        group: "Links",
        title: "Open the toolbox",
        hint: "tools.kabirmahmud.xyz · 208 browser tools",
        glyph: "⚒",
        to: "/tools",
        keywords: "tools utilities free browser",
      },
      ...profile.socials.map((social) => ({
        id: `link:${social.label}`,
        group: "Links",
        title: social.label,
        hint: `${social.handle} · ${social.url.replace(/^https?:\/\//, "")}`,
        glyph: "↗",
        href: social.url,
        keywords: "social profile external",
      })),
    ];

    const system: PaletteItem[] = [
      {
        id: "system:terminal",
        group: "System",
        title: "Open terminal",
        hint: "Hidden shell · ` anywhere",
        glyph: ">_",
        action: requestTerminal,
        keywords: "shell console command line",
      },
      {
        id: "system:scan",
        group: "System",
        title: "Scan the planets",
        hint: "Home overview · scanner HUD · press S",
        glyph: "◎",
        action: () => {
          navigate("/");
          openScanner();
        },
        keywords: "scanner dossier hud home",
      },
    ];

    return [...routes, ...studies, ...links, ...system];
  }, [navigate]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    const tokens = q.split(/\s+/);
    return items
      .map((item) => {
        const title = item.title.toLowerCase();
        const haystack = `${title} ${item.hint.toLowerCase()} ${item.group.toLowerCase()} ${item.keywords ?? ""}`;
        if (!tokens.every((token) => haystack.includes(token))) return null;
        const score = title.startsWith(q) ? 0 : title.includes(q) ? 1 : 2;
        return { item, score };
      })
      .filter((entry): entry is { item: PaletteItem; score: number } => entry !== null)
      .sort((a, b) => a.score - b.score)
      .map((entry) => entry.item);
  }, [items, query]);

  // Reset and focus whenever the palette opens.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    setActive(0);
    const frame = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Keep the active row visible while arrowing through a long list.
  useEffect(() => {
    if (!open) return;
    const node = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
    node?.scrollIntoView({ block: "nearest" });
  }, [active, open, filtered.length]);

  useEffect(() => {
    setActive((index) => Math.min(index, Math.max(0, filtered.length - 1)));
  }, [filtered.length]);

  if (!open) return null;

  const run = (item: PaletteItem | undefined) => {
    if (!item) return;
    onClose();
    if (item.action) {
      item.action();
      return;
    }
    if (item.to) {
      navigate(item.to);
      return;
    }
    if (item.href) {
      if (item.href.startsWith("mailto:")) window.location.href = item.href;
      else window.open(item.href, "_blank", "noopener,noreferrer");
    }
  };

  const onKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length) setActive((index) => (index + 1) % filtered.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length) setActive((index) => (index - 1 + filtered.length) % filtered.length);
    } else if (event.key === "Enter") {
      event.preventDefault();
      run(filtered[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "Tab") {
      // Single-focus overlay: keep focus in the input.
      event.preventDefault();
    }
  };

  let lastGroup = "";

  return (
    <div
      className="palette"
      role="dialog"
      aria-modal="true"
      aria-label="Ship computer quick jump"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="palette__panel">
        <div className="palette__bar">
          <span className="palette__mark" aria-hidden="true">
            ⌘
          </span>
          <input
            ref={inputRef}
            className="palette__input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={filtered[active] ? `palette-${filtered[active].id}` : undefined}
            aria-label="Search routes, case studies and links"
            placeholder="Ship computer — jump to a planet, project or link…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={onKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
          />
          <kbd className="palette__kbd">esc</kbd>
        </div>

        <div className="palette__list" id={listId} role="listbox" aria-label="Results" ref={listRef}>
          {filtered.length === 0 ? (
            <p className="palette__empty">
              No coordinates match “{query}”. Try <span>projects</span>, <span>skills</span> or <span>email</span>.
            </p>
          ) : (
            filtered.map((item, index) => {
              const showGroup = item.group !== lastGroup;
              lastGroup = item.group;
              const isActive = index === active;
              return (
                <div key={item.id} className="palette__row-wrap">
                  {showGroup ? <p className="palette__group">{item.group}</p> : null}
                  <button
                    type="button"
                    id={`palette-${item.id}`}
                    role="option"
                    aria-selected={isActive}
                    data-active={isActive ? "true" : undefined}
                    className={`palette__row${isActive ? " is-active" : ""}`}
                    onMouseMove={() => setActive(index)}
                    onClick={() => run(item)}
                  >
                    <span className="palette__glyph" aria-hidden="true">
                      {item.glyph}
                    </span>
                    <span className="palette__text">
                      <span className="palette__title">{item.title}</span>
                      <span className="palette__hint">{item.hint}</span>
                    </span>
                    <span className="palette__enter" aria-hidden="true">
                      ↵
                    </span>
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="palette__foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> jump
          </span>
          <span>
            <kbd>ctrl</kbd>
            <kbd>K</kbd> toggle
          </span>
        </div>
      </div>
    </div>
  );
}
