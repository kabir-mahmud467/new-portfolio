import type { CSSProperties, ReactNode } from "react";
import { cn } from "~/lib/hooks";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger delay in milliseconds. */
  delay?: number;
  as?: "div" | "section" | "li" | "article" | "header" | "p";
  id?: string;
  style?: CSSProperties;
};

/** Fades + lifts its children into view. The observer lives in SiteShell. */
export function Reveal({ children, className, delay = 0, as: Tag = "div", id, style }: RevealProps) {
  return (
    <Tag
      id={id}
      className={cn("reveal", className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Static, build-time JSON only — never user input.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
