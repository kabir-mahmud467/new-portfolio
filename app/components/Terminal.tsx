import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  experience,
  nav,
  pages,
  profile,
  projects,
  projectSlugs,
  skills,
  terminal as terminalCopy,
} from "~/data/content";
import { PLANETS, planetForPath, planetForRoute } from "~/data/planets";
import { getVisited } from "~/lib/explored";
import { requestPalette } from "~/lib/terminalBus";

type LineKind = "in" | "out" | "dim" | "ok" | "err" | "accent" | "head";
type Line = { id: number; kind: LineKind; text: string };

const ROUTES = ["/", "/about", "/projects", "/skills", "/experience", "/tools", "/writing", "/contact", "/terminal"];
const COMMANDS = [
  "help", "ls", "open", "fly", "cd", "cat", "scan", "explore", "palette", "whoami", "neofetch", "socials",
  "clear", "exit", "pwd", "echo", "date", "sudo",
];

function resolveRoute(input: string): string | null {
  const raw = input.trim().replace(/^\.?\//, "").replace(/\/+$/, "").toLowerCase();
  if (raw === "" || raw === "~" || raw === "home") return "/";
  if (ROUTES.includes(`/${raw}`)) return `/${raw}`;
  if (projectSlugs.includes(raw)) return `/projects/${raw}`;
  if (raw.startsWith("projects/")) {
    const slug = raw.slice("projects/".length);
    if (projectSlugs.includes(slug)) return `/projects/${slug}`;
  }
  return null;
}

function lsRoot(): string[] {
  return [
    ...nav.map((item) => `${item.to.replace(/^\//, "").padEnd(12)} ${item.label.toLowerCase()}`),
    `${"terminal".padEnd(12)} hidden shell (you are here)`,
  ];
}

function buildCatText(file: string): string[] | null {
  const key = file.replace(/\.(txt|md)$/i, "").toLowerCase();
  switch (key) {
    case "about":
      return [
        ...profile.bio.flatMap((paragraph) => [paragraph, ""]),
        ...pages.about.facts.map((fact) => `${fact.label.padEnd(10)} ${fact.value}`),
      ];
    case "resume":
      return [
        `${profile.name} — ${profile.role}`,
        `${profile.location} · ${profile.email}`,
        "",
        ...experience.flatMap((job) => [
          `${job.period}  ${job.role} @ ${job.org}`,
          ...job.highlights.map((highlight) => `  · ${highlight}`),
          "",
        ]),
        ...(profile.resumeUrl ? [`Full PDF: ${profile.resumeUrl}`] : ["Full PDF résumé available on request."]),
      ];
    case "skills":
      return skills.flatMap((group) => [`${group.title}: ${group.items.join(", ")}`, ""]);
    case "contact":
      return [
        `Email:    ${profile.email}`,
        ...profile.socials.map((social) => `${`${social.label}:`.padEnd(9)} ${social.url}`),
        "",
        profile.availability,
      ];
    case "projects":
      return projects.flatMap((project) => [
        `${project.slug.padEnd(16)} ${project.title} — ${project.tagline}`,
      ]);
    case "socials":
      return profile.socials.map((social) => `${social.label.padEnd(9)} ${social.handle}  ${social.url}`);
    case "principles":
      return pages.about.principles.flatMap((principle) => [`${principle.title}: ${principle.body}`, ""]);
    default:
      return null;
  }
}

const NEOFETCH_ART = [
  "        .------------.        ",
  "     .-'  .--------.  '-.     ",
  "    /   .'  o    o  '.   \\    ",
  "   |   /   .------.   \\   |   ",
  "   |  |   (  cy/>  )   |  |   ",
  "   |   \\   '------'   /   |   ",
  "    \\   '.          .'   /    ",
  "     '-.  '--------'  .-'     ",
  "        '------------'        ",
];

export function Terminal({ onClose }: { onClose: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const promptPath = location.pathname === "/" ? "~" : `~${location.pathname.replace(/\/+$/, "")}`;

  const nextId = useRef(0);
  const make = useCallback((kind: LineKind, text: string): Line => {
    nextId.current += 1;
    return { id: nextId.current, kind, text };
  }, []);

  const initialLines = useMemo<Line[]>(() => {
    const id0 = { v: 0 };
    const mk = (kind: LineKind, text: string): Line => ({ id: ++id0.v, kind, text });
    return [
      mk("dim", "kabir-portfolio shell · v1.0.0"),
      mk("head", terminalCopy.motd[0]),
      mk("out", terminalCopy.motd[1]),
      mk("accent", "Tip: try `ls`, `fly projects`, `scan about`, `explore`, or `neofetch`."),
    ];
  }, []);

  const [lines, setLines] = useState<Line[]>(initialLines);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Focus the input on open (desktop only — avoid summoning the mobile keyboard),
  // and always keep the newest output in view.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTop = body.scrollHeight;
  }, [lines]);

  const push = useCallback(
    (entries: Array<[LineKind, string]>) => {
      setLines((previous) => [...previous, ...entries.map(([kind, text]) => make(kind, text))]);
    },
    [make],
  );

  const run = useCallback(
    (raw: string) => {
      const commandLine = raw.trim();
      if (!commandLine) {
        push([["in", commandLine]]);
        return;
      }
      push([["in", commandLine]]);

      const [commandRaw, ...args] = commandLine.split(/\s+/);
      const command = commandRaw.toLowerCase();
      const argument = args.join(" ");

      switch (command) {
        case "help": {
          push([
            ["dim", "Available commands"],
            ...terminalCopy.help.map(
              ([usage, description]) => ["out", `  ${usage.padEnd(16)} ${description}`] as [LineKind, string],
            ),
          ]);
          return;
        }
        case "ls": {
          if (!argument) {
            push(lsRoot().map((text) => ["out", text] as [LineKind, string]));
            return;
          }
          const target = argument.replace(/^\.?\//, "").replace(/\/+$/, "").toLowerCase();
          if (target === "projects") {
            push([
              ...projects.map(
                (project) =>
                  ["out", `  ${project.slug.padEnd(16)} ${project.title} (${project.year})`] as [LineKind, string],
              ),
              ["dim", "  open projects/<slug> to jump to a case study"],
            ]);
            return;
          }
          push([["err", `ls: cannot access '${argument}': No such directory`]]);
          return;
        }
        case "open":
        case "fly":
        case "cd": {
          if (!argument) {
            push([["err", `${command}: missing route — try \`ls\` then \`${command} about\``]]);
            return;
          }
          const route = resolveRoute(argument);
          if (!route) {
            push([["err", `${command}: unknown route '${argument}'. Try \`ls\`.`]]);
            return;
          }
          if (route === "/terminal") {
            push([["accent", "You're already in the terminal. There is no deeper level. (Probably.)"]]);
            return;
          }
          push([["ok", `Warping to ${route} …`]]);
          navigate(route);
          onClose();
          return;
        }
        case "cat": {
          if (!argument) {
            push([
              ["err", "cat: missing file. Try: about, resume, skills, contact, projects, socials, principles"],
            ]);
            return;
          }
          const text = buildCatText(argument);
          if (text === null) {
            push([
              ["err", `cat: ${argument}: No such file. Try: about.txt, resume.txt, skills.txt, projects.txt`],
            ]);
            return;
          }
          push(text.map((line) => ["out", line] as [LineKind, string]));
          return;
        }
        case "scan": {
          const planet = argument ? planetForRoute(argument) : planetForPath(location.pathname);
          if (!planet) {
            if (argument) {
              push([
                [
                  "err",
                  `scan: unknown planet '${argument}'. Try: ${PLANETS.map((item) => item.name.toLowerCase()).join(", ")}`,
                ],
              ]);
            } else {
              push([
                [
                  "dim",
                  "Scan which planet? Try `scan about`, `scan projects`, `scan skills`, `scan experience`, `scan contact`.",
                ],
              ]);
            }
            return;
          }
          const visited = getVisited();
          push([
            ["head", `◉ SCAN · ${planet.name.toUpperCase()} · ${planet.index}/${PLANETS.length}`],
            ["out", `  ${planet.className}`],
            ["accent", `  ${planet.note}`],
            ...planet.readings.map(([key, value]) => ["out", `  ${key.padEnd(11)} ${value}`] as [LineKind, string]),
            [
              "dim",
              visited.includes(planet.route)
                ? "  ✓ logged in explorer log"
                : `  · not yet visited — \`fly ${planet.name.toLowerCase()}\` to log it`,
            ],
          ]);
          return;
        }
        case "explore": {
          const visited = getVisited();
          const complete = visited.length >= PLANETS.length;
          push([
            ["head", `★ EXPLORER LOG · ${visited.length}/${PLANETS.length} planets`],
            ...PLANETS.map((planet) => {
              const done = visited.includes(planet.route);
              return [
                "out",
                `  ${done ? "◉" : "○"} ${String(planet.index).padStart(2, "0")}  ${planet.name.padEnd(11)} ${
                  done ? "explored" : "uncharted"
                }`,
              ] as [LineKind, string];
            }),
            complete
              ? ["ok", "  Badge unlocked: System Explorer — all five planets charted."]
              : [
                  "dim",
                  `  ${PLANETS.length - visited.length} uncharted — use \`fly <planet>\` or click a planet on the home map.`,
                ],
          ]);
          return;
        }
        case "palette": {
          onClose();
          requestPalette();
          return;
        }
        case "whoami": {
          push([["out", terminalCopy.whoami]]);
          return;
        }
        case "neofetch": {
          const info = [
            `${"host".padEnd(10)} ${profile.name} @ portfolio`,
            `${"role".padEnd(10)} ${profile.role}`,
            `${"uptime".padEnd(10)} 4+ years building platforms`,
            `${"shell".padEnd(10)} react-router 7 · ssr:false · prerendered`,
            `${"de".padEnd(10)} three.js + custom css`,
            `${"location".padEnd(10)} ${profile.location}`,
            `${"status".padEnd(10)} ${profile.availability}`,
            `${"contact".padEnd(10)} ${profile.email}`,
          ];
          const total = Math.max(NEOFETCH_ART.length, info.length);
          const rows: Array<[LineKind, string]> = [];
          for (let i = 0; i < total; i += 1) {
            rows.push(["accent", `${(NEOFETCH_ART[i] ?? " ".repeat(30)).padEnd(32)}${info[i] ?? ""}`]);
          }
          push(rows);
          return;
        }
        case "socials": {
          push(profile.socials.map((social) => ["out", `${social.label.padEnd(9)} ${social.handle}  ${social.url}`]));
          return;
        }
        case "clear": {
          setLines([]);
          return;
        }
        case "exit":
        case "quit": {
          onClose();
          return;
        }
        case "pwd": {
          push([["out", location.pathname]]);
          return;
        }
        case "echo": {
          push([["out", argument]]);
          return;
        }
        case "date": {
          push([["out", new Date().toString()]]);
          return;
        }
        case "sudo": {
          push([["err", `${profile.shortName} is not in the sudoers file. This incident has been logged.`]]);
          return;
        }
        default: {
          push([["err", `command not found: ${commandRaw}. Type \`help\` for the list.`]]);
        }
      }
    },
    [location.pathname, navigate, onClose, push],
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const value = input;
    if (value.trim()) {
      setHistory((previous) => [...previous, value.trim()]);
    }
    setHistoryIndex(-1);
    setInput("");
    run(value);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(nextIndex);
      setInput(history[nextIndex]);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyIndex === -1) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex >= history.length) {
        setHistoryIndex(-1);
        setInput("");
      } else {
        setHistoryIndex(nextIndex);
        setInput(history[nextIndex]);
      }
      return;
    }
    if (event.key === "Tab") {
      event.preventDefault();
      const value = input.trim().toLowerCase();
      if (!value) return;
      if (!value.includes(" ")) {
        const matches = COMMANDS.filter((candidate) => candidate.startsWith(value));
        if (matches.length === 1) setInput(`${matches[0]} `);
        else if (matches.length > 1) push([["dim", matches.join("  ")]]);
        return;
      }
      const [first, ...rest] = value.split(/\s+/);
      if ((first === "open" || first === "cd" || first === "fly") && rest.length === 1) {
        const partial = rest[0];
        const options = [...ROUTES, ...projects.map((project) => `projects/${project.slug}`)].filter((candidate) =>
          candidate.replace(/^\//, "").startsWith(partial),
        );
        if (options.length === 1) setInput(`${first} ${options[0].replace(/^\//, "")}`);
        else if (options.length > 1) push([["dim", options.join("  ")]]);
      }
      if (first === "scan" && rest.length === 1) {
        const options = PLANETS.map((planet) => planet.name.toLowerCase()).filter((name) =>
          name.startsWith(rest[0]),
        );
        if (options.length === 1) setInput(`${first} ${options[0]}`);
        else if (options.length > 1) push([["dim", options.join("  ")]]);
      }
      if (first === "cat" && rest.length === 1) {
        const options = ["about", "resume", "skills", "contact", "projects", "socials", "principles"].filter((file) =>
          file.startsWith(rest[0]),
        );
        if (options.length === 1) setInput(`${first} ${options[0]}`);
        else if (options.length > 1) push([["dim", options.join("  ")]]);
      }
    }
  };

  return (
    <div
      className="terminal"
      role="dialog"
      aria-modal="true"
      aria-label="Interactive terminal"
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target.tagName !== "BUTTON" && target.tagName !== "A") inputRef.current?.focus();
      }}
    >
      <div className="terminal__frame">
        <div className="terminal__bar">
          <span className="terminal__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="terminal__title">
            visitor@{profile.shortName.toLowerCase()}-portfolio: {promptPath}
          </span>
          <button type="button" className="terminal__close" onClick={onClose}>
            exit <span aria-hidden="true">✕</span>
          </button>
        </div>

        <div className="terminal__body" ref={bodyRef} role="log" aria-live="polite" aria-label="Terminal output">
          {lines.map((line) => (
            <div key={line.id} className={`term-line term-line--${line.kind}`}>
              {line.kind === "in" ? (
                <>
                  <span className="prompt">
                    visitor@{profile.shortName.toLowerCase()}:{promptPath}$
                  </span>{" "}
                  {line.text}
                </>
              ) : (
                line.text
              )}
            </div>
          ))}
        </div>

        <form className="term-input-row" onSubmit={submit}>
          <label className="prompt" htmlFor="terminal-input">
            visitor@{profile.shortName.toLowerCase()}:{promptPath}$ <b aria-hidden="true">▸</b>
          </label>
          <input
            id="terminal-input"
            ref={inputRef}
            className="term-input"
            type="text"
            value={input}
            onChange={(event) => {
              setInput(event.target.value);
              setHistoryIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="send"
            placeholder="type a command…"
            aria-label="Terminal command"
          />
          <button type="submit" className="sr-only">
            Run command
          </button>
        </form>

        <p className="terminal__hint">
          ↑↓ history · Tab complete · Esc or `exit` to close · Ctrl/⌘+K ship computer
        </p>
      </div>
    </div>
  );
}
