import type { MetaFunction } from "react-router";
import { Link, useParams } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { profile, projectMeta, projects } from "~/data/content";
import { breadcrumbJsonLd, pageMeta, projectJsonLd } from "~/lib/seo";

export const meta: MetaFunction = ({ params }) => {
  const slug = params.slug ?? "";
  const project = projects.find((item) => item.slug === slug);
  if (!project) {
    return pageMeta({
      title: `Project not found — ${profile.name}`,
      description: "This project could not be found.",
      path: `/projects/${slug}`,
      noindex: true,
    });
  }
  const spec = projectMeta(project);
  return pageMeta({
    title: spec.title,
    description: spec.description,
    path: `/projects/${project.slug}`,
    image: `/og/projects-${project.slug}.png`,
    type: "article",
  });
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((item) => item.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;

  if (!project) {
    return (
      <section className="page">
        <div className="container container--narrow">
          <div className="panel">
            <p className="eyebrow">Unknown coordinates</p>
            <h1 className="title-lg" style={{ marginTop: 14 }}>
              That moon isn&apos;t on our charts.
            </h1>
            <p className="lead" style={{ marginTop: 14 }}>
              The project you&apos;re looking for doesn&apos;t exist — it may have been renamed or retired.
            </p>
            <div className="hero__cta">
              <Link to="/projects" className="btn btn--primary">
                All projects <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const next = projects[(index + 1) % projects.length];
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const path = `/projects/${project.slug}`;

  return (
    <article className="page" style={{ ["--accent" as string]: project.accent }}>
      <JsonLd data={projectJsonLd(project)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path },
        ])}
      />

      <div className="container container--narrow">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/projects">Projects</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{project.title}</span>
        </nav>

        <header className="case-hero">
          <span className="case-hero__accent" aria-hidden="true" />
          <p className="eyebrow eyebrow--plain" style={{ marginTop: 18, color: "var(--muted)" }}>
            Case study · {project.year} · Moon {String(index + 1).padStart(2, "0")} of {String(projects.length).padStart(2, "0")}
          </p>
          <h1 className="title-xl case-hero__title">{project.title}</h1>
          <p className="case-hero__tagline">{project.tagline}</p>

          <div className="case-actions">
            {project.links.live ? (
              <a
                className="btn btn--primary"
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit live site <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {project.links.repo ? (
              <a
                className="btn btn--ghost"
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                View source <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            <Link to="/projects" className="btn btn--ghost">
              All projects
            </Link>
          </div>

          <dl className="case-meta">
            <div className="case-meta__cell">
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
            <div className="case-meta__cell">
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div className="case-meta__cell">
              <dt>Team</dt>
              <dd>{project.team}</dd>
            </div>
          </dl>
        </header>

        <div className="case-body">
          <Reveal className="panel">
            <h2 className="case-block__label">The problem</h2>
            <p>{project.problem}</p>
          </Reveal>

          <Reveal className="panel" delay={70}>
            <h2 className="case-block__label">Approach</h2>
            <ol className="steps">
              {project.approach.map((step) => (
                <li key={step.slice(0, 30)}>{step}</li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="panel" delay={140}>
            <h2 className="case-block__label">Outcome</h2>
            <ul className="outcomes">
              {project.outcome.map((item) => (
                <li key={item.slice(0, 30)}>{item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="panel panel--flat" delay={70}>
            <h2 className="case-block__label">Summary &amp; stack</h2>
            <p>{project.summary}</p>
            <div className="chips" style={{ marginTop: 18 }}>
              {project.stack.map((tech) => (
                <span className="chip" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <nav className="case-nav" aria-label="More projects">
          <Link to={`/projects/${previous.slug}`} className="case-nav__card">
            <small>← Previous moon</small>
            <strong>{previous.title}</strong>
            <span className="muted" style={{ fontSize: "0.86rem" }}>
              {previous.tagline}
            </span>
          </Link>
          <Link to={`/projects/${next.slug}`} className="case-nav__card case-nav__card--next">
            <small>Next moon →</small>
            <strong>{next.title}</strong>
            <span className="muted" style={{ fontSize: "0.86rem" }}>
              {next.tagline}
            </span>
          </Link>
        </nav>
      </div>
    </article>
  );
}
