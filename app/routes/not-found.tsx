import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: "404 — Signal lost",
    description: "This page drifted off the star charts.",
    path: "/404",
    image: "/og/home.png",
    noindex: true,
  });

export default function NotFound() {
  return (
    <article className="page">
      <div className="container container--narrow">
        <div className="panel lost">
          <p className="lost__code" aria-hidden="true">
            404
          </p>
          <p className="eyebrow" style={{ marginTop: 12 }}>
            Signal lost
          </p>
          <h1 className="title-xl" style={{ marginTop: 14 }}>
            These coordinates are empty space.
          </h1>
          <p className="lead" style={{ marginTop: 16 }}>
            The page you were looking for isn&apos;t on any star chart. Let&apos;s get you back to familiar orbit.
          </p>
          <div className="hero__cta">
            <Link to="/" className="btn btn--primary">
              Back to base <span className="btn__arrow" aria-hidden="true">→</span>
            </Link>
            <Link to="/projects" className="btn btn--ghost">
              Browse projects
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
