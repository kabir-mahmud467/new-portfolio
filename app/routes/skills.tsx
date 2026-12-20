import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import type { CSSProperties } from "react";
import { JsonLd, Reveal } from "~/components/Reveal";
import { metaSpecs, pages, skills } from "~/data/content";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.skills.title,
    description: metaSpecs.skills.description,
    path: "/skills",
    image: "/og/skills.png",
  });

export default function Skills() {
  return (
    <article className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Skills", path: "/skills" }])} />

      <div className="container">
        <header className="page-head">
          <p className="eyebrow">{pages.skills.eyebrow}</p>
          <h1 className="title-xl page-head__title">
            Tools of the <span className="grad">trade</span>
          </h1>
          <p className="lead page-head__intro">{pages.skills.intro}</p>
        </header>

        <div className="skills-layout">
          <Reveal className="panel">
            <h2 className="title-md">Where I&apos;m strongest</h2>
            <p className="muted" style={{ marginTop: 6, fontSize: "0.88rem" }}>
              Self-assessed, recalibrated whenever a project humbles me.
            </p>
            <div className="radar" style={{ marginTop: 24 }} role="list" aria-label="Skill confidence">
              {pages.skills.radar.map((item, index) => (
                <div className="radar__row" role="listitem" key={item.label}>
                  <div className="radar__top">
                    <span>{item.label}</span>
                    <span>{Math.round(item.value * 100)}%</span>
                  </div>
                  <div className="radar__track" aria-hidden="true">
                    <div
                      className="radar__fill"
                      style={{ "--value": `${item.value * 100}%`, "--reveal-delay": `${index * 80}ms` } as CSSProperties}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 26 }}>
              <Link to="/projects" className="btn btn--primary btn--small">
                See it in practice <span className="btn__arrow" aria-hidden="true">→</span>
              </Link>
              <Link to="/experience" className="btn btn--ghost btn--small">
                Where I&apos;ve used it
              </Link>
            </div>
          </Reveal>

          <div className="skill-groups">
            {skills.map((group, index) => (
              <Reveal key={group.title} className="panel skill-group" delay={index * 70}>
                <div className="skill-group__head">
                  <h2>{group.title}</h2>
                  <span>{group.hint}</span>
                </div>
                <ul className="chips" aria-label={`${group.title} skills`}>
                  {group.items.map((item) => (
                    <li className="chip" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
