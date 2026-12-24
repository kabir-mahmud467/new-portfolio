import { useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import type { LinksFunction, MetaFunction } from "react-router";
import {
  Links,
  Meta,
  Outlet,
  Scripts,
  isRouteErrorResponse,
  useLocation,
  useNavigate,
  useRouteError,
} from "react-router";
import stylesheet from "./app.css?url";
import { Header } from "~/components/Header";
import { Footer } from "~/components/Footer";
import { Terminal } from "~/components/Terminal";
import { PlanetLabels } from "~/components/PlanetLabels";
import { ScannerHUD } from "~/components/ScannerHUD";
import { HomeBrief } from "~/components/HomeBrief";
import { CommandPalette } from "~/components/CommandPalette";
import { profile } from "~/data/content";
import { claimBadgeAnnouncement, markVisited } from "~/lib/explored";
import { cn, normalizePath, prefersReducedMotion, supportsWebGL, useMounted } from "~/lib/hooks";
import { PALETTE_OPEN_EVENT, TERMINAL_OPEN_EVENT, requestTerminal } from "~/lib/terminalBus";

export const links: LinksFunction = () => [
  { rel: "stylesheet", href: stylesheet },
  { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
  { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
  { rel: "manifest", href: "/site.webmanifest" },
];

export const meta: MetaFunction = () => [
  { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
  { name: "theme-color", content: "#05060e" },
  { name: "color-scheme", content: "dark" },
  { name: "generator", content: "React Router + Three.js" },
  { title: `${profile.name} — ${profile.role}` },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <meta name="theme-color" content="#05060e" />
        <Meta />
        <Links />
        {/* Content must never stay hidden if JavaScript is unavailable.
            dangerouslySetInnerHTML keeps hydration identical: with scripting
            enabled the browser parses <noscript> children as raw text. */}
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal{opacity:1!important;transform:none!important}.route{animation:none!important;opacity:1!important}.home-fallback{display:flex!important}</style>",
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
        {/* ScrollRestoration is a no-op in SPA mode on the client but still
            emits a <script> during pre-rendering, which breaks hydration. */}
        <Scripts />
      </body>
    </html>
  );
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

function SiteShell() {
  const location = useLocation();
  const pathname = normalizePath(location.pathname);
  const navigate = useNavigate();
  const mounted = useMounted();

  // ── 3D galaxy: fetch in its own chunk after first paint, then mount ──────
  // Content and route transitions only wait for the scene once it is really
  // available — never while the chunk is still downloading.
  const [Galaxy, setGalaxy] = useState<ComponentType | null>(null);
  // Visitors with "reduce motion" enabled get the calm static site by default,
  // but can explicitly opt in to the 3D scene with a small button.
  const [reducedMotion, setReducedMotion] = useState(false);
  const [force3d, setForce3d] = useState(false);
  // "off" lets the home page swap in its static planet index (no WebGL, or
  // reduced motion without opting in). It stays false while the scene loads.
  const [no3d, setNo3d] = useState(false);
  useEffect(() => {
    const reduced = prefersReducedMotion();
    document.documentElement.classList.toggle("force-3d", force3d);
    if (reduced && !force3d) {
      setReducedMotion(true);
      setNo3d(true);
      return;
    }
    if (!supportsWebGL()) {
      setNo3d(true);
      return;
    }
    setReducedMotion(false);
    setNo3d(false);
    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      import("~/three/GalaxyCanvas")
        .then((module) => {
          if (!cancelled) setGalaxy(() => module.default);
        })
        .catch(() => {
          /* No 3D for this visit — the static poster and content remain. */
          if (!cancelled) setNo3d(true);
        });
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(start, { timeout: 1200 });
    } else {
      timeoutId = setTimeout(start, 250);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, [force3d]);

  const galaxyOn = Galaxy !== null;

  const isHome = pathname === "/";

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("has-3d", galaxyOn && mounted);
    root.classList.toggle("no-3d", no3d && mounted);
    root.classList.toggle("is-home", isHome);
  }, [galaxyOn, no3d, mounted, isHome]);

  // ── Route-change choreography (content waits for the warp; veil flashes) ──
  const prevPath = useRef(pathname);
  const changed = prevPath.current !== pathname;
  useEffect(() => {
    prevPath.current = pathname;
  }, [pathname]);
  const delayed = galaxyOn && mounted && changed;
  const showVeil = delayed;

  // ── Scroll-reveal observer (re-scans after every route render) ──────────
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.in)"));
    if (nodes.length === 0) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  // ── Terminal overlay state ───────────────────────────────────────────────
  const [terminalOpen, setTerminalOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/terminal") setTerminalOpen(true);
  }, [pathname]);

  useEffect(() => {
    const open = () => setTerminalOpen(true);
    window.addEventListener(TERMINAL_OPEN_EVENT, open);
    return () => window.removeEventListener(TERMINAL_OPEN_EVENT, open);
  }, []);

  // ── Ship-computer command palette (Ctrl/⌘+K) ─────────────────────────────
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const open = () => setPaletteOpen(true);
    window.addEventListener(PALETTE_OPEN_EVENT, open);
    return () => window.removeEventListener(PALETTE_OPEN_EVENT, open);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && paletteOpen) {
        event.preventDefault();
        setPaletteOpen(false);
        return;
      }
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (isEditableTarget(event.target)) return;
        if (terminalOpen) return;
        setPaletteOpen((value) => !value);
        return;
      }
      if (event.key === "Escape" && terminalOpen) {
        event.preventDefault();
        setTerminalOpen(false);
        if (normalizePath(window.location.pathname) === "/terminal") navigate("/");
        return;
      }
      if (
        event.key === "`" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableTarget(event.target)
      ) {
        event.preventDefault();
        setTerminalOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [terminalOpen, paletteOpen, navigate]);

  // ── Explorer log: remember which planets were visited ────────────────────
  const [badgeToast, setBadgeToast] = useState(false);
  useEffect(() => {
    const firstVisit = markVisited(pathname);
    if (firstVisit && claimBadgeAnnouncement()) {
      setBadgeToast(true);
      const timer = setTimeout(() => setBadgeToast(false), 7000);
      return () => clearTimeout(timer);
    }
  }, [pathname]);

  useEffect(() => {
    if (!terminalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [terminalOpen]);

  const closeTerminal = () => {
    setTerminalOpen(false);
    if (pathname === "/terminal") navigate("/");
  };

  return (
    <>
      <div className="galaxy-layer" aria-hidden="true">
        {galaxyOn && mounted && Galaxy ? <Galaxy /> : null}
      </div>

      {isHome && galaxyOn && mounted ? <PlanetLabels /> : null}
      {isHome && galaxyOn && mounted ? (
        <ScannerHUD disabled={terminalOpen || paletteOpen} />
      ) : null}
      {isHome ? <HomeBrief disabled={terminalOpen || paletteOpen} /> : null}

      {reducedMotion && mounted && !galaxyOn ? (
        <button type="button" className="enable-3d" onClick={() => setForce3d(true)}>
          <span aria-hidden="true">✦</span> Enable 3D scene
        </button>
      ) : null}

      <Header />

      <main id="content" className="site-main">
        <div key={pathname} className={cn("route", delayed && "delayed")}>
          <Outlet />
        </div>
      </main>

      {isHome ? null : <Footer />}

      {showVeil ? <div key={pathname} className="warp-veil" aria-hidden="true" /> : null}

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />

      {terminalOpen ? <Terminal onClose={closeTerminal} /> : null}

      {badgeToast ? (
        <button
          type="button"
          className="badge-toast"
          onClick={() => {
            setBadgeToast(false);
            requestTerminal();
          }}
        >
          <span aria-hidden="true">★</span> System Explorer badge unlocked — open the terminal and type{" "}
          <code>explore</code>
        </button>
      ) : null}
    </>
  );
}

export default function App() {
  return <SiteShell />;
}

export function ErrorBoundary() {
  const error = useRouteError();
  const title = isRouteErrorResponse(error) && error.status === 404 ? "Signal lost" : "Something went wrong";
  const message =
    isRouteErrorResponse(error) && error.status === 404
      ? "These coordinates don't match any known body in the galaxy."
      : "An unexpected error interrupted the transmission. Try heading back to base.";
  return (
    <section className="page">
      <div className="container">
        <div className="panel lost">
          <p className="eyebrow">Error</p>
          <h1 className="title-xl" style={{ marginTop: 16 }}>
            {title}
          </h1>
          <p className="lead" style={{ marginTop: 16 }}>
            {message}
          </p>
          <div className="hero__cta">
            <a className="btn btn--primary" href="/">
              Back to base <span className="btn__arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
