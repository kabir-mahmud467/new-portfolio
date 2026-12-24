import type { CSSProperties } from "react";
import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { JsonLd } from "~/components/Reveal";
import { metaSpecs, nav, profile } from "~/data/content";
import { pageMeta, personJsonLd, websiteJsonLd } from "~/lib/seo";

export const meta: MetaFunction = () => [
  ...pageMeta({
    title: metaSpecs.home.title,
    description: metaSpecs.home.description,
    path: "/",
    image: "/og/home.png",
    type: "profile",
  }),
];

const ORB_COLORS: Record<string, string> = {
  about: "#ff5fa8",
  projects: "#5f8cff",
  skills: "#8b5cf6",
  experience: "#28f0ff",
  tools: "#ffb347",
  writing: "#c4b5fd",
  contact: "#3ef2a5",
};

/**
 * The home page is the 3D galaxy itself: sun and planets with their names
 * underneath, each planet flying you to its route. There is deliberately no
 * page copy on top of the scene — just this tiny fallback index, which only
 * appears when WebGL is unavailable / motion is reduced (or JS is off).
 */
export default function Home() {
  const stops = nav.filter((item) => item.to !== "/");

  return (
    <>
      <JsonLd data={personJsonLd} />
      <JsonLd data={websiteJsonLd()} />

      <h1 className="sr-only">
        {profile.name} — {profile.role}. Choose a planet:{" "}
        {stops.map((item) => item.label).join(", ")}.
      </h1>

      <section className="home-fallback" aria-label="Choose a planet">
        <p className="eyebrow">
          <span className="eyebrow__dot" aria-hidden="true" />
          Pick a destination
        </p>
        <div className="home-fallback__grid">
          {stops.map((item) => (
            <Link
              key={item.key}
              to={item.to}
              className="home-planet"
              style={{ "--dot": ORB_COLORS[item.key] ?? "#28f0ff" } as CSSProperties}
            >
              <span className="home-planet__orb" aria-hidden="true" />
              <span className="home-planet__name">{item.label}</span>
              <span className="home-planet__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
