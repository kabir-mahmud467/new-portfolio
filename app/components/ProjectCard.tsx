import { useRef } from "react";
import type { PointerEvent } from "react";
import { Link } from "react-router";
import type { Project } from "~/data/content";

type ProjectCardProps = {
  project: Project;
  index: number;
};

/**
 * Glass card with a pointer-tracked spotlight and a light 3D tilt.
 * Tilt is positional only (no motion sickness), and disabled on touch /
 * reduced motion via CSS media queries.
 */
export function ProjectCard({ project, index }: ProjectCardProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (event.pointerType !== "mouse") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    node.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    node.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    node.style.setProperty("--ry", `${((x - 0.5) * 7).toFixed(2)}deg`);
    node.style.setProperty("--rx", `${((0.5 - y) * 7).toFixed(2)}deg`);
    node.style.setProperty("--lift", "-4px");
  };

  const handleLeave = () => {
    const node = ref.current;
    if (!node) return;
    node.style.setProperty("--rx", "0deg");
    node.style.setProperty("--ry", "0deg");
    node.style.setProperty("--lift", "0px");
  };

  const number = String(index + 1).padStart(2, "0");

  return (
    <Link
      ref={ref}
      to={`/projects/${project.slug}`}
      className="project-card"
      style={{ "--accent": project.accent } as React.CSSProperties}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      aria-label={`${project.title} — ${project.tagline}. View case study`}
    >
      <div className="project-card__top">
        <span className="project-card__index">{number}</span>
        <span>
          {project.year} · {project.stack[0]}
        </span>
      </div>
      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__tagline">{project.tagline}</p>
      <div className="project-card__foot">
        <div className="chips">
          {project.stack.slice(0, 3).map((tech) => (
            <span className="chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
        <span className="project-card__go" aria-hidden="true">
          <svg width="15" height="15" viewBox="0 0 16 16" fill="none">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
