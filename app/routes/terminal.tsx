import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { nav } from "~/data/content";
import { pageMeta } from "~/lib/seo";

export const meta: MetaFunction = () =>
  pageMeta({
    title: "Terminal — Interactive shell",
    description: "A hidden interactive shell for exploring the portfolio by keyboard.",
    path: "/terminal",
    noindex: true,
  });

/**
 * The real shell is an overlay rendered by the root layout as soon as this
 * route mounts. This page is the no-JavaScript fallback: a readable index of
 * every route so the terminal URL is never a dead end.
 */
export default function TerminalRoute() {
  return (
    <article className="page">
      <div className="container container--narrow">
        <div className="panel">
          <p className="eyebrow">Shell</p>
          <h1 className="title-xl" style={{ marginTop: 16 }}>
            Terminal <span className="grad">mode</span>
          </h1>
          <p className="lead" style={{ marginTop: 18 }}>
            The interactive shell opens over this page automatically. Type <code className="chip">help</code> to see
            commands like <code className="chip">ls</code>, <code className="chip">open projects</code> and{" "}
            <code className="chip">cat resume</code>. Press <code className="chip">Esc</code> to leave.
          </p>
          <noscript>
            <p className="lead" style={{ marginTop: 18 }}>
              JavaScript is disabled, so the shell can&apos;t start. Use these links instead:
            </p>
          </noscript>
          <nav aria-label="Site routes" style={{ marginTop: 26 }}>
            <div className="chips">
              {nav.map((item) => (
                <Link key={item.to} to={item.to} className="chip" style={{ padding: "8px 14px" }}>
                  {item.label}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </article>
  );
}
