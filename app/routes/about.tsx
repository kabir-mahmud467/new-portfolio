import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { metaSpecs, pages, profile } from "~/data/content";
import { absoluteUrl, breadcrumbJsonLd, pageMeta, personJsonLd } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.about.title,
    description: metaSpecs.about.description,
    path: "/about",
    image: "/og/about.png",
    type: "profile",
  });

export default function About() {
  return (
    <article className="page">
      <JsonLd data={{ ...personJsonLd, "@id": absoluteUrl("/about#person") }} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <div className="container">
        <header className="page-head">
          <p className="eyebrow">{pages.about.eyebrow}</p>
          <h1 className="title-xl page-head__title">
            Half engineer, half designer, <span className="grad">all in on the details</span>.
          </h1>
          <p className="lead page-head__intro">{pages.about.intro}</p>
        </header>

        <div className="about-grid">
          <Reveal className="panel prose">
            <p className="eyebrow eyebrow--plain" style={{ marginBottom: 16, color: "var(--amber)" }}>
              Flight log
            </p>
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal className="panel" delay={90}>
            <h2 className="title-md" style={{ marginBottom: 14 }}>
              Quick facts
            </h2>
            <dl className="facts">
              {pages.about.facts.map((fact) => (
                <div className="facts__row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 22 }}>
              <Link to="/contact" className="btn btn--primary btn--small">
                Get in touch <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link to="/experience" className="btn btn--ghost btn--small">
                See experience
              </Link>
            </div>
          </Reveal>
        </div>

        <section className="section" aria-labelledby="principles-title">
          <Reveal className="section-head">
            <div>
              <p className="eyebrow">Operating principles</p>
              <h2 id="principles-title" className="title-lg section-head__title">
                How I work
              </h2>
            </div>
          </Reveal>
          <div className="principle-grid">
            {pages.about.principles.map((principle, index) => (
              <Reveal key={principle.title} className="principle" delay={index * 80}>
                <span className="principle__num">{String(index + 1).padStart(2, "0")}</span>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
