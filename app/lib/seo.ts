import type { MetaDescriptor } from "react-router";
import { SITE_URL, profile } from "~/data/content";

/** Canonical origin for absolute URLs in meta tags. Override with VITE_SITE_URL at build time. */
export const siteOrigin = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || SITE_URL
).replace(/\/+$/, "");

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${siteOrigin}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article" | "profile";
  noindex?: boolean;
};

export function pageMeta({
  title,
  description,
  path,
  image = "/og/home.png",
  type = "website",
  noindex = false,
}: PageMetaInput): MetaDescriptor[] {
  const url = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  return [
    { title },
    { name: "description", content: description },
    { name: "robots", content: noindex ? "noindex, follow" : "index, follow, max-image-preview:large" },
    { name: "author", content: profile.name },
    { property: "og:type", content: type },
    { property: "og:site_name", content: `${profile.name} — Portfolio` },
    { property: "og:locale", content: "en_US" },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: title },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    // React Router calls route `links()` without args on client navigations, so
    // dynamic routes emit their canonical URL through meta descriptors instead.
    { tagName: "link", rel: "canonical", href: url },
  ];
}

/** JSON-LD payloads. Rendered into the static HTML so crawlers read them without JS. */
export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: `${siteOrigin}/`,
  jobTitle: profile.role,
  description: profile.tagline,
  email: `mailto:${profile.email}`,
  knowsAbout: [
    "Software Architecture",
    "Backend Engineering",
    "Full-stack Development",
    "Node.js",
    "Express",
    "MongoDB",
    "React",
    "Vite",
    "Tailwind CSS",
    "Three.js",
    "SEO Content Systems",
    "Developer Tools",
    "Linux Security & Hardening",
  ],
  sameAs: profile.socials.map((s) => s.url),
};

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profile.name} — Portfolio`,
    url: `${siteOrigin}/`,
    author: { "@type": "Person", name: profile.name },
  };
}

export function projectJsonLd(project: {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  year: string;
  stack: string[];
  links: { live?: string; repo?: string };
}) {
  const url = `${siteOrigin}/projects/${project.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.title,
    headline: project.tagline,
    description: project.summary,
    url,
    dateCreated: project.year,
    programmingLanguage: project.stack,
    author: { "@type": "Person", name: profile.name, url: `${siteOrigin}/` },
    ...(project.links.repo ? { codeRepository: project.links.repo } : {}),
    ...(project.links.live ? { sameAs: [project.links.live] } : {}),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
