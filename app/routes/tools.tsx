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

export default function ToolsPage() {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const categories = useMemo(() => {
    if (!q) return toolCategories;
    return toolCategories
      .map((category) => ({
        ...category,
        tools: category.tools.filter(
          (tool) =>
            tool.name.toLowerCase().includes(q) || category.name.toLowerCase().includes(q),
        ),
      }))
      .filter((category) => category.tools.length > 0);
  }, [q]);

  const shown = categories.reduce((sum, category) => sum + category.tools.length, 0);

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
        <header className="page-head">
          <p className="eyebrow">Public workshop · Browser toolbox</p>
          <h1 className="title-xl page-head__title">
            {totalTools} tools that run <span className="grad">in your browser</span>
          </h1>
          <p className="lead page-head__intro">
            Free, client-side utilities for text, code, design, security, PDFs, images, SEO, networks
            and data. No signup, no uploads — your data never leaves the browser.
          </p>
          <p className="filter-note">
            <span>
              <strong>{String(totalTools).padStart(3, "0")}</strong> tools
            </span>
            <span>
              <strong>{String(toolCategories.length).padStart(2, "0")}</strong> categories
            </span>
            <span>Private by design</span>
            <span>Zero installs</span>
          </p>
        </header>

        <div className="tool-filter">
          <label htmlFor="tool-search" className="sr-only">
            Search tools
          </label>
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search 208 tools — try “json”, “pdf”, “color”…"
            autoComplete="off"
          />
          <span aria-live="polite">
            {q ? `${shown} matching` : `${toolCategories.length} categories`}
          </span>
        </div>

        {categories.length === 0 ? (
          <div className="panel" style={{ marginTop: 24 }}>
            <p className="muted">
              No tools matched “{query.trim()}”. Try a shorter keyword like “text”, “pdf” or “color”.
            </p>
          </div>
        ) : (
          <div className="tool-categories">
            {categories.map((category, index) => (
              <Reveal key={category.name} className="panel tool-category" delay={Math.min(index * 50, 250)}>
                <div className="tool-category__head">
                  <div>
                    <h2 className="title-md">{category.name}</h2>
                    <p className="muted tool-category__count">
                      {category.tools.length} {category.tools.length === 1 ? "tool" : "tools"}
                    </p>
                  </div>
                  <span className="tool-category__index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="tool-list">
                  {category.tools.map((tool) => (
                    <li key={tool.href}>
                      <a
                        href={`${TOOLS_ORIGIN}${tool.href}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{tool.name}</span>
                        <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
