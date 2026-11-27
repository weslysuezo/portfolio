import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";

export default function Footer() {
  const { email, linkedin, github } = profile.contact;

  // Only show links that have been filled in
  const links = [
    { label: "Email", href: isFilled(email) ? `mailto:${email}` : undefined },
    { label: "LinkedIn", href: isFilled(linkedin) ? linkedin : undefined },
    { label: "GitHub", href: isFilled(github) ? github : undefined },
  ].filter((link) => link.href);

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-6">
        <p>© {profile.name}</p>
        {links.length > 0 && (
          <ul className="flex gap-6">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                  {...(link.href?.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </footer>
  );
}
