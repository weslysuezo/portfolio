import { ArrowUp, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { GitHubIcon, LinkedInIcon } from "./icons";

export default function Footer() {
  const { email, linkedin, github } = profile.contact;

  // Only show links that have been filled in
  const links: { label: string; href?: string; icon: ReactNode }[] = [
    { label: "Email", href: isFilled(email) ? `mailto:${email}` : undefined, icon: <Mail className="h-4 w-4" /> },
    { label: "LinkedIn", href: isFilled(linkedin) ? linkedin : undefined, icon: <LinkedInIcon /> },
    { label: "GitHub", href: isFilled(github) ? github : undefined, icon: <GitHubIcon /> },
  ].filter((link) => link.href);

  return (
    <footer className="relative border-t border-border bg-surface">
      {/* Gradient line along the top edge */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent" />

      {/* Extra bottom padding keeps the floating chat button from covering the footer links */}
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 pb-28 pt-10 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-foreground">© {profile.name}</p>
          <p className="mt-1">Built with Next.js, Tailwind CSS, and Google Gemini.</p>
        </div>

        <div className="flex items-center gap-2">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-label={link.href?.startsWith("http") ? `${link.label} (opens in a new tab)` : link.label}
              title={link.label}
              {...(link.href?.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground transition duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent hover:shadow-lg hover:shadow-accent/20"
            >
              <span aria-hidden="true">{link.icon}</span>
            </a>
          ))}
          <a
            href="#top"
            className="group ml-2 inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3 font-medium text-foreground transition hover:text-accent"
          >
            Back to top
            <ArrowUp aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
