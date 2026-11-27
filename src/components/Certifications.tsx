import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { Section } from "./ui";

export default function Certifications() {
  return (
    <Section id="certifications" alt>
      <ul className="grid gap-6 sm:grid-cols-2">
        {profile.certifications.map((cert, i) => (
          <li
            key={i}
            className="flex flex-col rounded-xl border border-border bg-background p-6"
          >
            <p className="text-sm font-medium text-accent">{cert.issuer}</p>
            <h3 className="mt-1 text-lg font-semibold">{cert.name}</h3>
            {cert.date && <p className="mt-1 text-sm text-muted">{cert.date}</p>}
            {isFilled(cert.verifyUrl) && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-11 items-center font-semibold text-accent underline-offset-4 hover:underline"
              >
                Verify certificate
                <span className="sr-only">
                  {" "}
                  {cert.name} (opens in a new tab)
                </span>
                <span aria-hidden="true">&nbsp;→</span>
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
