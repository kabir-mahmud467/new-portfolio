import type { MetaFunction } from "react-router";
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

export default function Projects() {
  const featuredCount = projects.filter((project) => project.featured).length;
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
        <header className="page-head">
          <p className="eyebrow">Project system · Gas giant &amp; moons</p>
          <h1 className="title-xl page-head__title">
            Selected <span className="grad">work</span>
          </h1>
          <p className="lead page-head__intro">
            Shipped builds that span full-stack platforms, privacy-first browser tools, publishing systems and
            interactive web apps. Every project has its own moon in the sky behind this page — open one to fly to it.
          </p>
          <p className="filter-note">
            <span>
              <strong>{String(projects.length).padStart(2, "0")}</strong> projects
            </span>
            <span>
              <strong>{String(featuredCount).padStart(2, "0")}</strong> featured
            </span>
            <span>2025 — 2026</span>
            <span>Client-side &amp; full-stack</span>
          </p>
        </header>

        <div className="project-grid" style={{ marginTop: 36 }}>
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={Math.min(index * 70, 350)}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </article>
  );
}
