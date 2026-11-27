import { CalendarDays, GraduationCap, MapPin, Presentation, Trophy, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { IconTile, Section, cardClass, dateRange } from "./ui";

export default function Education() {
  return (
    <Section id="education">
      {/* Two columns on large screens: Education and Awards on the left, Training on the right */}
      <div className="grid items-start gap-12 lg:grid-cols-2">
        <div className="space-y-12">
          {/* Education */}
          <div>
            <ColumnHeading icon={GraduationCap}>Education</ColumnHeading>
            <ul className="space-y-6">
              {profile.education.map((item, i) => (
                <li key={i} className={`${cardClass} p-6`}>
                  <p className="text-lg font-semibold">{item.degree}</p>
                  <p className="font-medium text-accent">{item.school}</p>
                  <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays aria-hidden="true" className="h-4 w-4" />
                      {dateRange(item.startYear, item.endYear)}
                    </span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin aria-hidden="true" className="h-4 w-4" />
                        {item.location}
                      </span>
                    )}
                  </p>
                  {item.notes && (
                    <ul className="mt-4 space-y-1 border-t border-border pt-4 text-sm text-muted">
                      {item.notes.map((note, j) => (
                        <li key={j}>{note}</li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Awards: the first one is featured */}
          <div>
            <ColumnHeading icon={Trophy}>Awards</ColumnHeading>
            <ul className="space-y-4">
              {profile.awards.map((award, i) => (
                <li
                  key={i}
                  className={`${cardClass} flex gap-4 p-5 ${i === 0 ? "border-amber-400/60! bg-linear-to-br from-amber-400/10 to-transparent" : ""}`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition duration-300 group-hover:-rotate-12 group-hover:scale-110 ${
                      i === 0
                        ? "bg-linear-to-br from-amber-300 to-amber-500 text-amber-950"
                        : "bg-accent/10 text-accent"
                    }`}
                  >
                    <Trophy className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold">{award.title}</p>
                    {award.event && <p className="text-accent">{award.event}</p>}
                    {award.date && <p className="mt-1 text-sm text-muted">{award.date}</p>}
                    {award.description && <p className="mt-2 text-sm text-muted">{award.description}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Training and seminars, as a timeline */}
        <div>
          <ColumnHeading icon={Presentation}>Training and Seminars</ColumnHeading>
          <ol className={`${cardClass} p-6 sm:p-7`}>
            {profile.training.map((item, i) => (
              <li key={i} className="relative pb-7 pl-8 last:pb-0">
                {i < profile.training.length - 1 && (
                  <span aria-hidden="true" className="absolute bottom-0 left-[0.45rem] top-5 w-px bg-border" />
                )}
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-4 border-card bg-linear-to-br from-accent to-accent-2 ring-2 ring-accent/30"
                />
                <p className="font-semibold">{item.title}</p>
                {item.organizer && <p className="text-sm font-medium text-accent">{item.organizer}</p>}
                {item.date && <p className="mt-0.5 text-sm text-muted">{item.date}</p>}
                {item.description && <p className="mt-1.5 text-sm text-muted">{item.description}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}

function ColumnHeading({ icon, children }: { icon: LucideIcon; children: ReactNode }) {
  return (
    <h3 className="mb-5 flex items-center gap-3 text-xl font-semibold">
      <IconTile icon={icon} size="sm" />
      {children}
    </h3>
  );
}
