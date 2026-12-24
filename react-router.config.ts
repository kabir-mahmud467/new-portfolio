// React Router config: fully static build.
// Every known route is pre-rendered to real HTML (for SEO + instant first paint)
// and then hydrated into a client-side SPA. The 3D galaxy is a client-only
// enhancement layered on top, so crawlers and no-WebGL clients still get content.
import type { Config } from "@react-router/dev/config";
import { projectSlugs } from "./app/data/content";

export default {
  ssr: false,
  prerender: [
    "/",
    "/about",
    "/projects",
    ...projectSlugs.map((slug) => `/projects/${slug}`),
    "/skills",
    "/experience",
    "/tools",
    "/writing",
    "/contact",
    "/terminal",
  ],
} satisfies Config;
