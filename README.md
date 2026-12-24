# kabirmahmud.xyz

Kabir Mahmud's developer portfolio — a fast, statically pre-rendered site with an
interactive WebGL galaxy. The home page is a full-screen orbital map: a sun and
five clean planets, each with its name underneath. Click a planet (or its name)
and the camera flies to that route; every project is a moon with its own
case-study page.

Built with **React Router v7** (framework mode, `ssr: false` + prerender),
**React 19**, **TypeScript**, **Tailwind v4**, **Three.js** and
**React Three Fiber**.

## Quick start

```bash
npm install
npm run dev        # local dev server
npm run build      # static build in build/client
npm run preview    # serve the production build on :4173
npm run typecheck  # route typegen + tsc
npm run static     # regenerate OG images, sitemap, robots, icons
```

## Editing content

Almost everything lives in **`app/data/`**:

- `content.ts` — profile, nav, about/skills/experience/contact copy, meta specs and terminal copy.
- `projects.ts` — the 18 real shipped projects: title, tagline, summary, stack,
  highlights, links. Each `slug` automatically becomes a route,
  `/projects/:slug`, plus a moon in the 3D scene.
- `library.ts` — the 208-tool browser toolbox catalogue (12 categories) and the
  155-guide writing archive (31 topic clusters), used by `/tools` and `/writing`.
  Each tool page is also shipped as a self-contained static HTML file under
  `public/tools/` so it runs directly on this domain (no separate subdomain).

After changing projects or meta specs, regenerate the static SEO assets:

```bash
npm run static
```

That rewrites `public/og/*.png`, `public/sitemap.xml`, `public/robots.txt`,
`public/favicon.svg`, `public/apple-touch-icon.png` and
`public/site.webmanifest` from the content manifest.

### Adding a project

1. Add an entry to `projects` in `app/data/content.ts`.
2. Run `npm run static` to create its OG image and include it in the sitemap.
3. Run `npm run build` — the slug is prerendered automatically from
   `projectSlugs` in `react-router.config.ts`.

## Routes

| Route | Scene body | Page |
| --- | --- | --- |
| `/` | Orbital map: sun + five planets, clickable | Planet labels + on-demand Mission brief drawer |
| `/about` | Terrestrial planet | Story, quick facts, principles |
| `/projects` | Ringed gas giant | Filterable project grid |
| `/projects/:slug` | One moon per slug | Case study |
| `/skills` | Asteroid belt / crystals | Stack grouped by domain |
| `/experience` | Comet + orbital rings | Timeline |
| `/tools` | Overview scene | Searchable 208-tool browser toolbox |
| `/writing` | Overview scene | Filterable 155-guide writing archive |
| `/contact` | Relay outpost | Links, copy-email, availability |
| `/terminal` | Hidden shell (also opens with the `` ` `` key) | Interactive terminal |
| `*` | — | 404 |

On the home page the camera sits in front of the whole system so every planet
and name tag fits on screen. Hovering a planet highlights its name (and vice
versa); clicking either starts a flight to that route. Section routes show the
fully detailed body — with its moons, crystals, comet trail or relay dish — and
the astronaut, who shrinks into warp during the flight while page content fades
in after the warp. Scroll drives the astronaut's walk cycle, and the pointer
gently tilts the camera. The orbital map hides the busy moons/debris and gives
every planet the same size and an evenly spaced orbit ring so it stays tidy.

### Hidden extras

- **Terminal** — open with the header button or press `` ` `` anywhere. Commands:
  `help`, `ls`, `open <route>`, `fly <route>`, `cd <route>`, `cat <file>`,
  `scan [planet]`, `explore`, `palette`, `whoami`, `neofetch`, `socials`, `pwd`,
  `echo`, `date`, `clear`, `exit`, `sudo`. Supports command history
  (ArrowUp/ArrowDown) and Tab completion.
- **Ship-computer command palette** — `Ctrl/⌘+K` (or `palette` in the terminal)
  opens a fuzzy quick-jump over routes, case studies, links and system actions.
- **Planet scanner HUD** — on the home map press `S` or tap the reticle button.
  Hover a planet (or step with ←/→, or hover a name tag) to move the target
  reticle and read its dossier; `Enter` or "Land" flies there, `Esc` closes.
- **Explorer log** — visiting all five planets unlocks the *System Explorer*
  badge: a one-time toast appears and `explore` in the terminal shows progress.
- **Mission brief** — a subtle bottom-left pill on the home map opens a compact
  drawer with the résumé-style overview: stats, what I build, core stack,
  recent chapters and quick links. The orbital map stays clean by default.

## SEO & performance

- Every known route is **prerendered to real HTML** at build time, including a
  unique `<title>`, description, canonical URL, Open Graph/Twitter tags and
  JSON-LD (Person, WebSite, CreativeWork, BreadcrumbList).
- `sitemap.xml` and `robots.txt` are generated from content.
- The 3D galaxy is a **client-only enhancement**: it is never rendered during
  pre-rendering and is fetched after first paint whenever the visit has WebGL,
  and is always enabled. The Three.js engine (`three`), the
  React Three Fiber bindings (`react-three`) and the scene (`GalaxyCanvas`) are
  split into separate chunks that download in parallel and cache independently,
  so the initial HTML, CSS and app code stay small.
- No-WebGL visitors get the full page content with a static planet index and a
  gradient backdrop. `prefers-reduced-motion` still wraps the interface's CSS
  transitions/animations and scroll reveals, but the 3D scene stays enabled. A
  `<noscript>` style makes content visible without JavaScript.
- No backend, no database, no third-party scripts or analytics.

> Note: `three` (~600 kB uncompressed, ~150 kB gzipped) is only loaded for the
> interactive scene. Lighthouse on a cold cache will show it as a deferred,
> post-paint request; it does not block content or fonts.

## Deploying to Vercel

The repo includes `vercel.json` (build command, output directory
`build/client`, clean URLs, SPA fallback to `__spa-fallback.html` for unknown
routes). Either:

```bash
npm i -g vercel
vercel --prod --env VITE_SITE_URL=https://kabirmahmud.xyz
```

or import the GitHub repo in the Vercel dashboard and set
`VITE_SITE_URL=https://kabirmahmud.xyz`. Then add `kabirmahmud.xyz` as the
production domain in the Vercel project settings.

`VITE_SITE_URL` overrides the default `https://kabirmahmud.xyz` used for
canonical, Open Graph and sitemap URLs at build time.

## Project structure

```
app/
  data/content.ts        ← primary content file
  data/planets.ts        scanner dossiers (HUD + terminal `scan`)
  root.tsx               layout, route choreography, reveal observer, terminal state
  routes.ts              route table
  routes/                one page component per route
  components/            Header, Footer, Reveal, ProjectCard, Terminal, PlanetLabels,
                         ScannerHUD, CommandPalette
  three/
    GalaxyCanvas.tsx     lazy R3F canvas entry (client-only)
    GalaxyScene.tsx      camera rig, warp travel, pointer/scroll input
    Bodies.tsx           six celestial bodies, moons, rings, crystals
    Astronaut.tsx        procedural low-poly walker
    Starfield.tsx        layered stars
    views.ts             route → body mapping and camera offsets
    store.ts, textures.ts
  lib/                   seo helpers, hooks, terminal/palette bus, scanner
                         store, explorer log
  app.css                all styling (galaxy layers, cards, terminal, responsive)
scripts/
  export_content.mjs     exports content manifest for Python
  gen_static.py          generates OG images, sitemap, robots, icons
public/                  static SEO assets (generated)
react-router.config.ts   ssr:false + prerender list
vercel.json              Vercel build + routing config
```
# new-portfolio
# new-portfolio
# new-portfolio
