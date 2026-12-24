import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { metaSpecs, profile } from "~/data/content";
import { TOOLS_ORIGIN, toolCategories, totalTools } from "~/data/library";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.tools.title,
    description: metaSpecs.tools.description,
    path: "/tools",
    image: "/og/tools.png",
  });

const pad = (value: number, width = 2) => String(value).padStart(width, "0");

export default function ToolsPage() {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("All");
  const q = query.trim().toLowerCase();

  const searched = useMemo(
    () =>
      toolCategories
        .map((category) => ({
          ...category,
          tools: q
            ? category.tools.filter(
                (tool) =>
                  tool.name.toLowerCase().includes(q) || category.name.toLowerCase().includes(q),
              )
            : category.tools,
        }))
        .filter((category) => category.tools.length > 0),
    [q],
  );

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const category of searched) map.set(category.name, category.tools.length);
    return map;
  }, [searched]);

  const visible = active === "All" ? searched : searched.filter((category) => category.name === active);
  const shown = visible.reduce((sum, category) => sum + category.tools.length, 0);

  const handleQuery = (value: string) => {
    setQuery(value);
    if (value.trim()) setActive("All");
  };

  const reset = () => {
    setQuery("");
    setActive("All");
  };

  return (
    <article className="page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `${profile.name} — Free Browser Tools`,
          numberOfItems: totalTools,
          itemListElement: toolCategories.flatMap((category) =>
            category.tools.map((tool) => ({
              "@type": "ListItem",
              name: tool.name,
              url: `${TOOLS_ORIGIN}${tool.href}`,
            })),
          ),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Tools", path: "/tools" }])} />

      <div className="container">
        <header className="hud-head">
          <div>
            <p className="eyebrow">Public workshop · Browser toolbox</p>
            <h1 className="title-xl page-head__title">
              {totalTools} tools that run <span className="grad">in your browser</span>
            </h1>
            <p className="lead page-head__intro">
              Free, client-side utilities for text, code, design, security, PDFs, images, SEO, networks
              and data. No signup, no uploads — your data never leaves the browser.
            </p>
          </div>

          <aside className="hud-console hud-console--amber" aria-label="Toolbay telemetry">
            <div className="hud-console__bar">
              <span className="hud-console__pulse" aria-hidden="true" />
              <span>Workshop online</span>
              <span className="hud-console__tag">BAY-00</span>
            </div>
            <dl className="hud-console__stats">
              <div>
                <dt>Tools</dt>
                <dd>{pad(totalTools, 3)}</dd>
              </div>
              <div>
                <dt>Bays</dt>
                <dd>{pad(toolCategories.length)}</dd>
              </div>
              <div>
                <dt>Uploads</dt>
                <dd>00</dd>
              </div>
            </dl>
            <p className="hud-console__hint">
              Everything runs locally inside this tab. Pick a bay or search the manifest below.
            </p>
          </aside>
        </header>

        <section className="toolbay" aria-labelledby="toolbay-title">
          <h2 id="toolbay-title" className="sr-only">
            Browse browser tools
          </h2>

          <div className="toolbay-dock">
            <div className="toolbay-search">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.4" />
                <path d="m10.5 10.5 3.2 3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
              <label htmlFor="tool-search" className="sr-only">
                Search tools
              </label>
              <input
                id="tool-search"
                type="search"
                value={query}
                onChange={(event) => handleQuery(event.target.value)}
                placeholder={`Search ${totalTools} tools — try “json”, “pdf”, “color”…`}
                autoComplete="off"
              />
              {query ? (
                <button type="button" className="toolbay-search__clear" onClick={() => handleQuery("")}>
                  clear <span aria-hidden="true">✕</span>
                </button>
              ) : (
                <span className="toolbay-search__hint" aria-hidden="true">
                  local only
                </span>
              )}
            </div>
            <p className="toolbay-dock__meta" aria-live="polite">
              <strong>{pad(shown)}</strong>
              <span>
                {q
                  ? shown === 1
                    ? "matching tool"
                    : "matching tools"
                  : active === "All"
                    ? `tools across ${toolCategories.length} bays`
                    : `tools in ${active}`}
              </span>
            </p>
          </div>

          <div className="sector-tabs toolbay-tabs" role="group" aria-label="Filter tools by category">
            <button
              type="button"
              className="sector-tab"
              aria-pressed={active === "All"}
              onClick={() => setActive("All")}
            >
              All <span>{pad(q ? searched.reduce((sum, category) => sum + category.tools.length, 0) : totalTools, 3)}</span>
            </button>
            {toolCategories.map((category) => (
              <button
                key={category.name}
                type="button"
                className="sector-tab"
                aria-pressed={active === category.name}
                onClick={() => setActive(category.name)}
              >
                {category.name} <span>{pad(counts.get(category.name) ?? 0)}</span>
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="panel" style={{ marginTop: 20 }}>
              <p className="muted">
                No tools matched “{query.trim() || active}”. Try a shorter keyword like “text”, “pdf” or “color”.
              </p>
              <button type="button" className="btn btn--ghost btn--small" style={{ marginTop: 16 }} onClick={reset}>
                Reset search
              </button>
            </div>
          ) : (
            <div className="tool-bays">
              {visible.map((category, index) => (
                <Reveal key={category.name} className="tool-bay" delay={Math.min(index * 45, 220)}>
                  <header className="tool-bay__head">
                    <span className="tool-bay__idx" aria-hidden="true">
                      {pad(toolCategories.findIndex((item) => item.name === category.name) + 1)}
                    </span>
                    <div>
                      <h2 className="tool-bay__title">{category.name}</h2>
                      <p className="tool-bay__count">
                        {category.tools.length} {category.tools.length === 1 ? "module" : "modules"} · browser-native
                      </p>
                    </div>
                    <span className="tool-bay__total" aria-hidden="true">
                      {pad(category.tools.length)}
                    </span>
                  </header>
                  <ul className="tool-bay__grid">
                    {category.tools.map((tool, toolIndex) => (
                      <li key={tool.href}>
                        <a href={tool.href}>
                          <span className="tool-bay__num" aria-hidden="true">
                            {pad(toolIndex + 1)}
                          </span>
                          <span className="tool-bay__name">{tool.name}</span>
                          <span className="tool-bay__arrow" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          )}
        </section>
      </div>
    </article>
  );
}
