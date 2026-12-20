import { Link } from "react-router";
import { nav, profile } from "~/data/content";

export function Footer() {
  const year = 2026; // fixed so prerendered HTML and client always match
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name}. Built with React Router, Three.js &amp; too much coffee.
        </p>
        <div className="footer-meta">
          {nav.slice(1).map((item) => (
            <Link key={item.to} to={item.to}>
              {item.label}
            </Link>
          ))}
          <span>
            Press <kbd>`</kbd> for terminal
          </span>
        </div>
      </div>
    </footer>
  );
}
