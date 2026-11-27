// Shown for any URL that doesn't exist. Renders inside the normal layout (navbar, footer, chat).
// Kept as a light Server Component because Next.js sends it with every page.

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Compass, Mail } from "lucide-react";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: `Page not found | ${profile.name}`,
};

export default function NotFound() {
  return (
    <section aria-labelledby="not-found-heading" className="relative isolate overflow-hidden">
      {/* Same dotted background and glow as the hero */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]" />
        <div className="absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 animate-float rounded-full bg-accent/20 blur-3xl" />
      </div>

      <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:py-32">
        <span
          aria-hidden="true"
          className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-2 text-primary-foreground shadow-xl shadow-accent/30"
        >
          <Compass className="h-8 w-8" />
        </span>

        <p aria-hidden="true" className="text-gradient mt-8 text-7xl font-extrabold tracking-tight sm:text-8xl">
          404
        </p>
        <h1 id="not-found-heading" className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-lg text-muted">
          The page you&apos;re looking for doesn&apos;t exist or may have moved. Everything about{" "}
          {profile.name.split(" ")[0]} is on the home page.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="btn-shine group relative inline-flex min-h-11 items-center gap-2 rounded-xl bg-linear-to-r from-primary to-accent px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-accent/25 transition duration-300 hover:-translate-y-0.5"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to home
          </Link>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-border bg-card/70 px-5 py-2.5 text-sm font-semibold backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-accent/60 hover:text-accent"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}
