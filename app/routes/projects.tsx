import { useMemo, useState } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { ProjectCard } from "~/components/ProjectCard";
import { metaSpecs, projects } from "~/data/content";
import { absoluteUrl, breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.projects.title,
    description: metaSpecs.projects.description,
    path: "/projects",
    image: "/og/projects.png",
  });

const pad = (value: number) => String(value).padStart(2, "0");

export default function Projects() {
  const [active, setActive] = useState("All");
  const featuredCount = projects.filter((project) => project.featured).length;

  const filters = useMemo(() => {
    const seen = new Set<string>();
    for (const project of projects) {
      for (const category of project.categories) seen.add(category);
    }
    return ["All", ...Array.from(seen)];
  }, []);

  const visible = active === "All" ? projects : projects.filter((project) => project.categories.includes(active));
  const priority = visible.filter((project) => project.featured);
  const manifest = visible.filter((project) => !project.featured);

  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Projects",
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: absoluteUrl(`/projects/${project.slug}`),
    })),
  };

  return (
    <article className="page">
      <JsonLd data={itemList} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }])} />

      <div className="container">
        <header className="hud-head">
          <div>
            <p className="eyebrow">Orbital shipyard · Project registry</p>
            <h1 className="title-xl page-head__title">
              Selected <span className="grad">work</span>
            </h1>
            <p className="lead page-head__intro">
              Shipped builds that span full-stack platforms, privacy-first browser tools, publishing systems and
              interactive web apps. Every project has its own moon in the sky behind this page — open one to fly to it.
            </p>
          </div>

          <aside className="hud-console" aria-label="Project registry telemetry">
            <div className="hud-console__bar">
              <span className="hud-console__pulse" aria-hidden="true" />
              <span>Registry online</span>
              <span className="hud-console__tag">ORB-01</span>
            </div>
            <dl className="hud-console__stats">
              <div>
                <dt>Missions</dt>
                <dd>{pad(projects.length)}</dd>
              </div>
              <div>
                <dt>Priority</dt>
                <dd>{pad(featuredCount)}</dd>
              </div>
              <div>
                <dt>Span</dt>
                <dd>25–26</dd>
              </div>
            </dl>
            <p className="hud-console__hint">
              Moons above are live targets. Hover to identify one, click to open its case file.
            </p>
          </aside>
        </header>

        <section className="shipyard" aria-labelledby="registry-title">
          <h2 id="registry-title" className="sr-only">
            Project registry
          </h2>

          <div className="console-bar">
            <p className="console-bar__label">
              <span className="console-bar__dot" aria-hidden="true" />
              Manifest
              <span>
                {pad(visible.length)} / {pad(projects.length)}
              </span>
            </p>
            <div className="sector-tabs" role="group" aria-label="Filter projects by category">
              {filters.map((filter) => {
                const count =
                  filter === "All"
                    ? projects.length
                    : projects.filter((project) => project.categories.includes(filter)).length;
                return (
                  <button
                    key={filter}
                    type="button"
                    className="sector-tab"
                    aria-pressed={active === filter}
                    onClick={() => setActive(filter)}
                  >
                    {filter} <span>{pad(count)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="panel" style={{ marginTop: 20 }}>
              <p className="muted">No missions in this sector yet.</p>
              <button type="button" className="btn btn--ghost btn--small" style={{ marginTop: 16 }} onClick={() => setActive("All")}>
                Reset filter
              </button>
            </div>
          ) : (
            <>
              {priority.length > 0 ? (
                <div className="priority-grid">
                  {priority.map((project, index) => (
                    <Reveal key={project.slug} delay={Math.min(index * 70, 220)}>
                      <ProjectCard project={project} index={projects.indexOf(project)} />
                    </Reveal>
                  ))}
                </div>
              ) : null}

              {manifest.length > 0 ? (
                <div className="manifest">
                  <div className="manifest__head" aria-hidden="true">
                    <span>No.</span>
                    <span>Mission / objective</span>
                    <span>Stack</span>
                    <span>Year</span>
                    <span />
                  </div>
                  {manifest.map((project, index) => (
                    <Reveal key={project.slug} delay={Math.min(index * 35, 220)}>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="manifest-row"
                        style={{ "--accent": project.accent } as React.CSSProperties}
                      >
                        <span className="manifest-row__idx">{pad(projects.indexOf(project) + 1)}</span>
                        <span className="manifest-row__main">
                          <span className="manifest-row__title">
                            {project.title}
                            <span className="manifest-row__cats">{project.categories[0]}</span>
                          </span>
                          <span className="manifest-row__tagline">{project.tagline}</span>
                        </span>
                        <span className="manifest-row__stack">
                          {project.stack.slice(0, 3).map((tech) => (
                            <span key={tech}>{tech}</span>
                          ))}
                        </span>
                        <span className="manifest-row__year">{project.year}</span>
                        <span className="manifest-row__open" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              ) : null}
            </>
          )}
        </section>
      </div>
    </article>
  );
}
