// Small shared building blocks for the page sections.

import type { ReactNode } from "react";
import { sectionTitle } from "@/data/navigation";

/** A page section with a consistent width, spacing, and heading. */
export function Section({
  id,
  alt = false,
  children,
}: {
  id: string;
  alt?: boolean; // tinted background, to separate neighboring sections
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={alt ? "bg-surface" : undefined}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2
          id={`${id}-heading`}
          className="text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {sectionTitle(id)}
        </h2>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}

/** A link styled as a button. External links open in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  download = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean | string; // a string sets the saved file's name
}) {
  const external = href.startsWith("http");
  const styles =
    variant === "primary"
      ? "bg-primary text-primary-foreground hover:opacity-90"
      : "border border-border text-foreground hover:bg-surface";

  return (
    <a
      href={href}
      download={download === true ? "" : download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-5 py-2.5 text-sm font-semibold transition ${styles}`}
    >
      {children}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** A small label, used for skills and tech. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-full border border-border bg-background px-3 py-1 text-sm text-foreground">
      {children}
    </li>
  );
}

/** A list of tags. Renders nothing for an empty list. */
export function TagList({ items, label }: { items: string[]; label: string }) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <Tag key={`${i}-${item}`}>{item}</Tag>
      ))}
    </ul>
  );
}

/** Joins a date range, skipping missing parts: "Feb 2025 – May 2025". */
export function dateRange(start?: string, end?: string): string {
  return [start, end].filter(Boolean).join(" – ");
}
