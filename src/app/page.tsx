import { navLinks } from "@/data/navigation";
import { profile } from "@/data/profile";

// Temporary placeholder sections so the navbar links can be tested.
// Each one is replaced by a real component in Phase 4.
export default function Home() {
  return (
    <>
      <section id="top" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-lg text-muted">{profile.title}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#contact"
            className="rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90"
          >
            Contact
          </a>
          <a
            href="#projects"
            className="rounded-md border border-border px-5 py-3 font-semibold hover:bg-surface"
          >
            View projects
          </a>
        </div>
      </section>

      {navLinks.map((link, i) => (
        <section
          key={link.id}
          id={link.id}
          aria-labelledby={`${link.id}-heading`}
          className={i % 2 === 0 ? "bg-surface" : ""}
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
            <h2 id={`${link.id}-heading`} className="text-3xl font-bold tracking-tight">
              {link.label}
            </h2>
            <p className="mt-4 text-muted">This section is built in Phase 4.</p>
          </div>
        </section>
      ))}
    </>
  );
}
