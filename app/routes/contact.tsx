import { useState } from "react";
import type { MetaFunction } from "react-router";
import { JsonLd, Reveal } from "~/components/Reveal";
import { metaSpecs, pages, profile } from "~/data/content";
import { breadcrumbJsonLd, pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: metaSpecs.contact.title,
    description: metaSpecs.contact.description,
    path: "/contact",
    image: "/og/contact.png",
  });

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="page">
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <div className="container">
        <header className="page-head">
          <p className="eyebrow">{pages.contact.eyebrow}</p>
          <h1 className="title-xl page-head__title">
            Have a <span className="grad">mission</span> in mind?
          </h1>
          <p className="lead page-head__intro">{pages.contact.intro}</p>
        </header>

        <Reveal className="panel contact-panel">
          <div>
            <p className="kicker">Direct line</p>
            <a className="contact-email" href={`mailto:${profile.email}`} style={{ marginTop: 12 }}>
              {profile.email}
            </a>
            <div className="contact-actions">
              <a className="btn btn--primary" href={`mailto:${profile.email}?subject=Let%27s%20work%20together`}>
                Send a transmission <span aria-hidden="true">→</span>
              </a>
              <button type="button" className="btn btn--ghost" onClick={copyEmail} aria-live="polite">
                {copied ? "Copied ✓" : "Copy email"}
              </button>
            </div>
            <p className="contact-note">
              {pages.contact.response} · {profile.timezone}
            </p>
            <p className="contact-note" style={{ marginTop: 6 }}>
              Prefer a form? None here — no backend, no tracking, just a mailto link that works everywhere.
            </p>
          </div>

          <div>
            <p className="kicker" style={{ marginBottom: 12 }}>
              Elsewhere in the galaxy
            </p>
            <div className="social-list">
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  className="social-row"
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="social-row__label">{social.label}</span>
                  <span className="social-row__handle">{social.handle}</span>
                  <span className="social-row__arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <p className="contact-note" style={{ marginTop: 20 }}>
              Status: <span style={{ color: "#6ff2b6" }}>●</span> {profile.availability}
            </p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}
