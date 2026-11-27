import Image from "next/image";
import { Briefcase, GraduationCap, MapPin, Target, type LucideIcon } from "lucide-react";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { publicFileExists } from "@/lib/files";
import { Section, cardClass } from "./ui";

export default function About() {
  // The photo only shows once the file is in public/
  const showPhoto = publicFileExists(profile.photo);
  const school = profile.education[0];

  // Quick facts, all taken from profile.ts
  const facts: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: GraduationCap, label: "Education", value: school ? `${school.degree}, ${school.school}` : "" },
    { icon: Target, label: "Looking for", value: profile.availability.targetRoles.join(" / ") },
    { icon: Briefcase, label: "Work setup", value: profile.availability.workSetup },
    { icon: MapPin, label: "Preferred location", value: profile.availability.location },
  ].filter((fact) => isFilled(fact.value));

  return (
    <Section id="about" alt>
      <div className="grid items-start gap-12 md:grid-cols-[1fr_17rem]">
        <div>
          <div className="reveal space-y-4 text-lg leading-relaxed text-muted">
            {profile.about.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Quick facts">
            {facts.map(({ icon: Icon, label, value }) => (
              <li key={label} className={`${cardClass} flex items-start gap-3 p-4`}>
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent transition duration-300 group-hover:scale-110 group-hover:bg-accent group-hover:text-primary-foreground"
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-muted">{label}</span>
                  <span className="mt-0.5 block font-medium">{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {showPhoto && profile.photo && (
          <div className="group reveal relative order-first mx-auto w-44 md:order-last md:mt-2 md:w-full">
            {/* Glow and offset frame behind the photo */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-accent to-accent-2 opacity-30 blur-xl transition duration-500 group-hover:opacity-60"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[1.75rem] border-2 border-accent/40 transition duration-500 group-hover:translate-x-4 group-hover:translate-y-4"
            />
            <div className="relative overflow-hidden rounded-[1.75rem] border-4 border-card shadow-2xl">
              {/* Shimmering placeholder while the photo loads; the photo covers it once it arrives */}
              <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-surface" />
              <Image
                src={profile.photo}
                alt={profile.photoAlt ?? `Photo of ${profile.name}`}
                width={288}
                height={288}
                sizes="(min-width: 768px) 272px, 176px"
                // The photo is a tall portrait: crop to a square near the top so the face stays in view
                className="relative aspect-square w-full object-cover object-[50%_15%] transition duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
