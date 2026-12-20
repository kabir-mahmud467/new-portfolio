import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router";
import { nav, profile } from "~/data/content";
import { normalizePath } from "~/lib/hooks";
import { requestTerminal } from "~/lib/terminalBus";

export function isNavActive(pathname: string, to: string): boolean {
  const path = normalizePath(pathname);
  if (to === "/") return path === "/";
  return path === to || path.startsWith(`${to}/`);
}

export function Header() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <Link to="/" className="brand" aria-label={`${profile.name} — home`}>
            <span className="brand__mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span className="brand__name">
              {profile.name}
              <span>_</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary">
            {nav.map((item) => {
              const active = isNavActive(location.pathname, item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav__link"
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="term-trigger"
              onClick={requestTerminal}
              aria-label="Open terminal (backtick key)"
              title="Open terminal — press ` anywhere"
            >
              <span aria-hidden="true">&gt;_</span>
              <span>terminal</span>
              <kbd aria-hidden="true">`</kbd>
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <nav
          id="mobile-menu"
          className={`mobile-menu${open ? " is-open" : ""}`}
          aria-label="Mobile"
          hidden={!open}
        >
          {nav.map((item, index) => {
            const active = isNavActive(location.pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className="mobile-menu__link"
                aria-current={active ? "page" : undefined}
              >
                {item.label}
                <span>0{index + 1}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
