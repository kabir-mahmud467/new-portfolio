import { useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { metaSpecs, profile } from "~/data/content";
import { totalArticles, writingCategories, writingTopics } from "~/data/library";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.writing.title,
    description: metaSpecs.writing.description,
    path: "/writing",
    image: "/og/writing.png",
  });

const FEATURED_CATEGORIES = ["Architecture", "Backend", "Security", "SEO", "Frontend", "Linux"];

export default function WritingPage() {
  const [active, setActive] = useState("All");
  const categories = active === "All" ? writingCategories : writingCategories.filter((c) => c.name === active);

  return (
    <article className="page">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `${profile.name} — Technical Writing`,
          description: metaSpecs.writing.description,
          hasPart: writingTopics.map((topic) => ({
            "@type": "CreativeWorkSeries",
            name: `${topic.category} guides`,
            numberOfItems: topic.titles.length,
          })),
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Writing", path: "/writing" }])} />

      <div className="container">
        <header className="page-head">
          <p className="eyebrow">Long-form archive · Technical writing</p>
          <h1 className="title-xl page-head__title">
            Notes from <span className="grad">production</span>, not tutorials
          </h1>
          <p className="lead page-head__intro">
            Deep technical writing on architecture, backend systems, MongoDB, security, SEO, Linux,
            Termux and developer tooling — drawn from the platforms, dashboards and tools in my
            portfolio.
          </p>
          <p className="filter-note">
            <span>
              <strong>{totalArticles}</strong> published guides
            </span>
            <span>
              <strong>{writingTopics.length}</strong> topic clusters
            </span>
            <span>
              <strong>{writingCategories.length}</strong> categories
            </span>
            <span>Architecture → shell automation</span>
          </p>
        </header>

        <section aria-labelledby="writing-categories-title" style={{ marginTop: 34 }}>
          <h2 id="writing-categories-title" className="sr-only">
            Browse writing by category
          </h2>
          <div className="archive-tabs" role="group" aria-label="Filter writing by category">
            <button
              type="button"
              className="archive-tab"
              aria-pressed={active === "All"}
              onClick={() => setActive("All")}
            >
              All <span>{totalArticles}</span>
            </button>
            {writingCategories.map((category) => (
              <button
                key={category.name}
                type="button"
                className="archive-tab"
                aria-pressed={active === category.name}
                onClick={() => setActive(category.name)}
              >
                {category.name} <span>{category.count}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="archive-grid">
          {categories.map((category, index) => (
            <Reveal key={category.name} className="panel archive-card" delay={Math.min(index * 50, 250)}>
              <div className="tool-category__head">
                <div>
                  <h2 className="title-md">{category.name}</h2>
                  <p className="muted tool-category__count">
                    {category.topics.length} {category.topics.length === 1 ? "topic" : "topics"} ·{" "}
                    {category.count} guides
                  </p>
                </div>
                <span className="tool-category__index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="archive-topics">
                {category.topics.map((topic) => (
                  <div key={topic.titles[0]} className="archive-topic">
                    <p className="archive-topic__lead">{topic.titles[0]}</p>
                    <ul>
                      {topic.titles.slice(1).map((title) => (
                        <li key={title}>{title}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="panel" style={{ marginTop: 28 }}>
          <p className="kicker">Writing themes</p>
          <p className="muted" style={{ marginTop: 10, fontSize: "0.92rem", lineHeight: 1.7 }}>
            Core tracks: {FEATURED_CATEGORIES.join(" · ")} — plus MongoDB, DevOps, Performance,
            Career, Tools, Termux, Servers and Shell &amp; Automation.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 20 }}>
            <Link to="/projects" className="btn btn--primary btn--small">
              See the work <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/tools" className="btn btn--ghost btn--small">
              Browse the toolbox
            </Link>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
