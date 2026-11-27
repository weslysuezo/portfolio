"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";
import { resumeDownloadName } from "@/lib/resume";
import { sectionIcons } from "./icons";
import ThemeToggle from "./ThemeToggle";

// "Wesly Y. Suezo" -> "WS"
const initials = (() => {
  const parts = profile.name.split(" ").filter(Boolean);
  return `${parts[0]?.[0] ?? ""}${parts.length > 1 ? parts[parts.length - 1][0] : ""}`.toUpperCase();
})();

export default function Navbar({ showResume = false }: { showResume?: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Highlight the link of the section currently in the middle of the screen
  useEffect(() => {
    // "top" is the hero: when it's in the middle of the screen, no link is highlighted
    const sections = ["top", ...navLinks.map((link) => link.id)]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id === "top" ? "" : entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-lg">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="group flex items-center gap-2.5 font-bold tracking-tight">
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-sm text-primary-foreground shadow-md shadow-accent/30 transition duration-300 group-hover:-rotate-6 group-hover:scale-110"
          >
            {initials}
          </span>
          <span className="text-lg">{profile.name}</span>
        </a>

        <div className="flex items-center gap-1">
          {/* Desktop links, with an underline that grows on hover and marks the current section */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                  className="relative rounded-md px-3 py-2 text-sm font-medium text-muted transition-colors after:absolute after:inset-x-3 after:bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-linear-to-r after:from-accent after:to-accent-2 after:transition-transform after:duration-300 hover:text-foreground hover:after:scale-x-100 aria-[current=true]:text-foreground aria-[current=true]:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {showResume && (
            <a
              href={profile.resumeUrl}
              download={resumeDownloadName}
              title="Download resume"
              className="group btn-shine relative mr-1 hidden h-10 items-center gap-2 rounded-xl bg-linear-to-r from-primary to-accent px-3 text-sm font-semibold text-primary-foreground shadow-md shadow-accent/25 transition duration-300 hover:-translate-y-0.5 lg:inline-flex xl:px-4"
            >
              <Download aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              {/* Icon only on large screens, where the navbar is tight; screen readers always hear the label */}
              <span className="max-xl:sr-only">Resume</span>
            </a>
          )}

          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="ml-1 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border transition hover:border-accent hover:text-accent lg:hidden"
          >
            {open ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Fills from left to right as the page scrolls */}
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-linear-to-r from-accent to-accent-2" />

      {/* Mobile menu */}
      <div id="mobile-menu" hidden={!open} className="border-t border-border bg-background lg:hidden">
        <ul className="mx-auto grid max-w-6xl gap-1 px-4 py-3 sm:grid-cols-2 sm:px-6">
          {navLinks.map((link) => {
            const Icon = sectionIcons[link.id];
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? "true" : undefined}
                  className="group flex items-center gap-3 rounded-xl px-3 py-3 text-base font-medium text-muted transition hover:bg-surface hover:text-foreground aria-[current=true]:bg-surface aria-[current=true]:text-foreground"
                >
                  {Icon && (
                    <span aria-hidden="true" className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 text-accent transition group-hover:scale-110">
                      <Icon className="h-4 w-4" />
                    </span>
                  )}
                  {link.title ?? link.label}
                </a>
              </li>
            );
          })}
        </ul>
        {showResume && (
          <div className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
            <a
              href={profile.resumeUrl}
              download={resumeDownloadName}
              onClick={() => setOpen(false)}
              className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-linear-to-r from-primary to-accent font-semibold text-primary-foreground shadow-md"
            >
              <Download aria-hidden="true" className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
