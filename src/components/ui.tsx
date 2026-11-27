// Small shared building blocks for the page sections.

import type { ReactNode } from "react";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { navLinks, sectionTitle } from "@/data/navigation";
import { sectionIcons } from "./icons";

/** A page section with a consistent width, spacing, and an icon heading. */
export function Section({
  id,
  alt = false,
  children,
}: {
  id: string;
  alt?: boolean; // tinted background, to separate neighboring sections
  children: ReactNode;
}) {
  const number = String(navLinks.findIndex((link) => link.id === id) + 1).padStart(2, "0");
  const icon = sectionIcons[id];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative ${alt ? "bg-surface" : ""}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="reveal">
          <div className="flex items-center gap-3" aria-hidden="true">
            {icon && <IconTile icon={icon} />}
            <span className="font-mono text-sm font-semibold tracking-widest text-accent">{number}</span>
            <span className="h-px w-16 bg-linear-to-r from-accent to-transparent" />
          </div>
          <h2 id={`${id}-heading`} className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            {sectionTitle(id)}
          </h2>
        </div>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

/** A rounded gradient square holding an icon. Grows and tilts when its card is hovered. */
export function IconTile({ icon: Icon, size = "md" }: { icon: LucideIcon; size?: "sm" | "md" | "lg" }) {
  const box = { sm: "h-9 w-9 rounded-lg", md: "h-11 w-11 rounded-xl", lg: "h-16 w-16 rounded-2xl" }[size];
  const glyph = { sm: "h-4 w-4", md: "h-5 w-5", lg: "h-8 w-8" }[size];
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center bg-linear-to-br from-accent to-accent-2 text-primary-foreground shadow-lg shadow-accent/25 transition duration-300 group-hover:-rotate-6 group-hover:scale-110 ${box}`}
    >
      <Icon className={glyph} />
    </span>
  );
}

/** Card styles: lifts, brightens its border, and glows under the mouse on hover. */
export const cardClass =
  "spotlight reveal group relative overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-xl hover:shadow-accent/10";

/** A link styled as a button. External links open in a new tab. */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  download = false,
  icon: Icon,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  download?: boolean | string; // a string sets the saved file's name
  icon?: LucideIcon | ((props: { className?: string }) => ReactNode);
}) {
  const external = href.startsWith("http");
  const styles =
    variant === "primary"
      ? "btn-shine bg-linear-to-r from-primary to-accent text-primary-foreground shadow-lg shadow-accent/25 hover:shadow-xl hover:shadow-accent/30"
      : "border border-border bg-card/70 text-foreground backdrop-blur hover:border-accent/60 hover:text-accent";

  return (
    <a
      href={href}
      download={download === true ? "" : download || undefined}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`group/btn relative inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 ${styles}`}
    >
      {Icon && <Icon className="h-4 w-4 transition-transform duration-300 group-hover/btn:scale-110" />}
      {children}
      {variant === "primary" && !Icon && (
        <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
      )}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  );
}

/** A small label, used for skills and tech. An optional icon shows before the text. */
export function Tag({ children, icon }: { children: ReactNode; icon?: ReactNode }) {
  return (
    <li className="group/tag inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-sm text-foreground transition duration-200 hover:-translate-y-0.5 hover:border-accent hover:text-accent">
      {icon}
      {children}
    </li>
  );
}

/** A list of tags. Renders nothing for an empty list. Pass renderIcon to show an icon in each tag. */
export function TagList({
  items,
  label,
  renderIcon,
}: {
  items: string[];
  label: string;
  renderIcon?: (item: string) => ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item, i) => (
        <Tag key={`${i}-${item}`} icon={renderIcon?.(item)}>
          {item}
        </Tag>
      ))}
    </ul>
  );
}

/** Joins a date range, skipping missing parts: "Feb 2025 – May 2025". */
export function dateRange(start?: string, end?: string): string {
  return [start, end].filter(Boolean).join(" – ");
}
