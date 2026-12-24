import type { MetaFunction } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { experience, metaSpecs, pages } from "~/data/content";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.experience.title,
    description: metaSpecs.experience.description,
    path: "/experience",
    image: "/og/experience.png",
    type: "profile",
  });

export default function ExperiencePage() {
  return (
    <article className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Experience", path: "/experience" }])} />

      <div className="container container--narrow">
        <header className="page-head">
          <p className="eyebrow">{pages.experience.eyebrow}</p>
          <h1 className="title-xl page-head__title">
            From Linux roots to <span className="grad">production platforms</span>
          </h1>
          <p className="lead page-head__intro">{pages.experience.intro}</p>
        </header>

        <ol className="timeline">
          {experience.map((item, index) => (
            <Reveal as="li" className="timeline__item" key={`${item.org}-${item.period}`} delay={Math.min(index * 70, 280)}>
              <span className="timeline__dot" aria-hidden="true" />
              <div className="panel timeline__card">
                <div className="timeline__top">
                  <span className="timeline__period">{item.period}</span>
                  <span className="timeline__kind">{item.kind}</span>
                </div>
                <h2 className="timeline__role">{item.role}</h2>
                <p className="timeline__org">{item.org}</p>
                <p className="timeline__summary">{item.summary}</p>
                {item.highlights.length > 0 ? (
                  <ul className="timeline__list">
                    {item.highlights.map((highlight) => (
                      <li key={highlight.slice(0, 30)}>{highlight}</li>
                    ))}
                  </ul>
                ) : null}
                {item.stack.length > 0 ? (
                  <div className="chips timeline__stack">
                    {item.stack.map((tech) => (
                      <span className="chip" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </article>
  );
}
