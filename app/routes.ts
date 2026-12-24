import type { RouteConfig } from "@react-router/dev/routes";
import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("about", "routes/about.tsx"),
  route("projects", "routes/projects.tsx"),
  route("projects/:slug", "routes/project.tsx"),
  route("skills", "routes/skills.tsx"),
  route("experience", "routes/experience.tsx"),
  route("tools", "routes/tools.tsx"),
  route("writing", "routes/writing.tsx"),
  route("contact", "routes/contact.tsx"),
  route("terminal", "routes/terminal.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
