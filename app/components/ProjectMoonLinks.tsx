import { useEffect } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import { projects } from "~/data/content";
import { moonDomRefs, setMoonHover } from "~/three/moonLabels";

/**
 * Invisible, accessible click targets pinned over each project moon on the
 * /projects page. The WebGL moon tracker positions them every frame; hovering
 * a target lights up its moon and shows the project name.
 */
export function ProjectMoonLinks() {
  useEffect(
    () => () => {
      moonDomRefs.clear();
      setMoonHover(null);
    },
    [],
  );

  return (
    <nav className="moon-links" aria-label="Projects orbiting the shipyard">
      {projects.map((project) => {
        const style = { "--moon": project.accent } as CSSProperties;
        const register = (element: HTMLElement | null) => {
          if (element) moonDomRefs.set(project.slug, element);
          else moonDomRefs.delete(project.slug);
        };
        return (
          <Link
            key={project.slug}
            to={`/projects/${project.slug}`}
            ref={register}
            className="moon-link"
            style={style}
            aria-label={`${project.title} — open case study`}
            onPointerEnter={() => setMoonHover(project.slug)}
            onPointerLeave={() => setMoonHover(null)}
            onFocus={() => setMoonHover(project.slug)}
            onBlur={() => setMoonHover(null)}
          >
            <span className="moon-link__label" aria-hidden="true">
              {project.title}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
