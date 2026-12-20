import { useEffect } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { nav, profile } from "~/data/content";
import { HOME_STOPS } from "~/three/views";
import { labelEls, setLabelHighlight } from "~/three/labels";
import { getScanner, setScanRoute } from "~/lib/scanner";

const NAMES: Record<string, string> = Object.fromEntries(nav.map((item) => [item.key, item.label]));

const DOT_COLORS: Record<string, string> = {
  home: "#ffb23e",
  about: "#ff5fa8",
  projects: "#5f8cff",
  skills: "#8b5cf6",
  experience: "#28f0ff",
  contact: "#3ef2a5",
};

/**
 * Name tags pinned under each body in the home system overview. The actual
 * screen positions are written onto these nodes by `LabelTracker` inside the
 * WebGL scene, so the labels stay glued to the planets while the camera moves.
 */
export function PlanetLabels() {
  useEffect(
    () => () => {
      labelEls.clear();
      setLabelHighlight(null);
    },
    [],
  );

  return (
    <nav className="planet-labels" aria-label="Bodies in the galaxy">
      {HOME_STOPS.map((stop) => {
        const name = stop.body === "home" ? profile.name : (NAMES[stop.body] ?? stop.body);
        const style = { "--dot": DOT_COLORS[stop.body] } as CSSProperties;
        const register = (element: HTMLElement | null) => {
          if (element) labelEls.set(stop.route, element);
          else labelEls.delete(stop.route);
        };

        return (
          <div key={stop.body} className="planet-label" ref={register} style={style}>
            {stop.route === "/" ? (
              <span className="planet-label__tag planet-label__tag--static">
                <span className="planet-label__dot" aria-hidden="true" />
                {name}
              </span>
            ) : (
              <Link
                to={stop.route}
                className="planet-label__tag"
                onPointerEnter={() => {
                  setLabelHighlight(stop.route);
                  if (getScanner().open) setScanRoute(stop.route);
                }}
                onPointerLeave={() => setLabelHighlight(null)}
                onFocus={() => setLabelHighlight(stop.route)}
                onBlur={() => setLabelHighlight(null)}
              >
                <span className="planet-label__dot" aria-hidden="true" />
                {name}
                <span className="planet-label__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}
