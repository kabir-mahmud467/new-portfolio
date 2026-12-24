import { useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "react-router";
import { experience, pages, profile, projects } from "~/data/content";
import { totalArticles, totalTools } from "~/data/library";
import { getScanner, subscribeScanner } from "~/lib/scanner";

/**
 * Compact mission brief on the home orbital map: the home page stays a clean
 * map by default, and this drawer surfaces the résumé-style overview (what I
 * build, proof points, stack, timeline and routes) on demand.
 */
export function HomeBrief({ disabled }: { disabled: boolean }) {
  const [open, setOpen] = useState(false);
  const scannerOpen = useSyncExternalStore(subscribeScanner, getScanner, getScanner).open;

  useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const services = pages.about.services.slice(0, 6);
  const stack = ["Node.js", "Express", "MongoDB", "React", "Vite", "Tailwind CSS", "GSAP", "Three.js", "Vercel", "Linux"];

  return (
    <>
      {!open && !scannerOpen ? (
        <button
          type="button"
          className="brief-trigger"
          onClick={() => setOpen(true)}
          disabled={disabled}
          aria-label="Open mission brief"
          aria-haspopup="dialog"
        >
          <span aria-hidden="true">✦</span>
          <span>Mission brief</span>
        </button>
      ) : null}

      {open ? (
        <div
          className="brief"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            className="brief__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="brief-title"
          >
            <div className="brief__bar">
              <span className="brief__mark" aria-hidden="true">
                ✦
              </span>
              <span className="brief__label">Mission brief · home</span>
              <button type="button" className="brief__close" onClick={() => setOpen(false)}>
                esc <span aria-hidden="true">✕</span>
              </button>
            </div>

            <div className="brief__body">
              <header className="brief__head">
                <p className="eyebrow" style={{ margin: 0 }}>
                  {profile.location}
                </p>
                <h2 id="brief-title" className="title-lg" style={{ marginTop: 10 }}>
                  {profile.name}
                </h2>
                <p className="brief__role">{profile.role}</p>
                <p className="brief__lead">{profile.tagline}</p>
              </header>

              <div className="stat-grid brief__stats">
                {profile.stats.map((stat) => (
                  <div className="stat-cell" key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <div className="brief__section">
                <p className="kicker">What I build</p>
                <div className="brief__services">
                  {services.map((service) => (
                    <div key={service.title}>
                      <strong>{service.title}</strong>
                      <p>{service.body}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="brief__section">
                <p className="kicker">Core stack</p>
                <div className="chips" style={{ marginTop: 12 }}>
                  {stack.map((tech) => (
                    <span className="chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="brief__section">
                <p className="kicker">Recent chapters</p>
                <ol className="brief__timeline">
                  {experience.slice(0, 3).map((item) => (
                    <li key={item.period}>
                      <span>{item.period}</span>
                      <div>
                        <strong>{item.role}</strong>
                        <p>{item.org}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="brief__section">
                <p className="kicker">Explore the system</p>
                <div className="brief__links">
                  <Link to="/projects" className="btn btn--primary btn--small">
                    {projects.length} projects <span className="btn__arrow" aria-hidden="true">→</span>
                  </Link>
                  <Link to="/tools" className="btn btn--ghost btn--small">
                    {totalTools} tools
                  </Link>
                  <Link to="/writing" className="btn btn--ghost btn--small">
                    {totalArticles} guides
                  </Link>
                  <Link to="/experience" className="btn btn--ghost btn--small">
                    Experience
                  </Link>
                  <Link to="/contact" className="btn btn--ghost btn--small">
                    Contact
                  </Link>
                </div>
              </div>

              <p className="brief__foot">
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
                <span>{profile.availability}</span>
              </p>
            </div>
          </section>
        </div>
      ) : null}
    </>
  );
}
