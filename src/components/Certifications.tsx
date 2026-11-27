import { ArrowUpRight, BadgeCheck, CalendarDays } from "lucide-react";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { IconTile, Section, cardClass } from "./ui";

export default function Certifications() {
  return (
    <Section id="certifications" alt>
      <ul className="grid gap-6 sm:grid-cols-2">
        {profile.certifications.map((cert, i) => (
          <li key={i} className={`${cardClass} flex flex-col p-6 sm:p-7`}>
            {/* Large faded badge in the corner */}
            <BadgeCheck
              aria-hidden="true"
              className="absolute -bottom-8 -right-8 h-40 w-40 rotate-12 text-accent/10 transition duration-500 group-hover:rotate-0 group-hover:scale-110 group-hover:text-accent/15"
            />

            <div className="flex items-center gap-3">
              <IconTile icon={BadgeCheck} size="sm" />
              <p className="text-sm font-semibold text-accent">{cert.issuer}</p>
            </div>
            <h3 className="mt-4 text-lg font-semibold sm:text-xl">{cert.name}</h3>
            {cert.date && (
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-muted">
                <CalendarDays aria-hidden="true" className="h-4 w-4" />
                {cert.date}
              </p>
            )}
            {isFilled(cert.verifyUrl) && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-6 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-xl border border-accent/30 bg-accent/5 px-4 font-semibold text-accent transition hover:bg-accent hover:text-primary-foreground"
              >
                Verify certificate
                <span className="sr-only">
                  {" "}
                  {cert.name} (opens in a new tab)
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
