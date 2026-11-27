import { profile } from "@/data/profile";
import { Section, dateRange } from "./ui";

export default function Education() {
  return (
    <Section id="education">
      <div className="grid gap-10 lg:grid-cols-3">
        {/* Education */}
        <div>
          <h3 className="mb-4 text-xl font-semibold">Education</h3>
          <ul className="space-y-6">
            {profile.education.map((item, i) => (
              <li key={i} className="rounded-xl border border-border bg-surface p-6">
                <p className="font-semibold">{item.degree}</p>
                <p className="text-accent">{item.school}</p>
                <p className="mt-1 text-sm text-muted">
                  {dateRange(item.startYear, item.endYear)}
                  {item.location && ` · ${item.location}`}
                </p>
                {item.notes && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-muted">
                    {item.notes.map((note, j) => (
                      <li key={j}>{note}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Awards */}
        <div>
          <h3 className="mb-4 text-xl font-semibold">Awards</h3>
          <ul className="space-y-4">
            {profile.awards.map((award, i) => (
              <li key={i} className="rounded-xl border border-border bg-surface p-6">
                <p className="font-semibold">{award.title}</p>
                {award.event && <p className="text-accent">{award.event}</p>}
                {award.date && <p className="mt-1 text-sm text-muted">{award.date}</p>}
                {award.description && (
                  <p className="mt-2 text-sm text-muted">{award.description}</p>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Training and seminars */}
        <div>
          <h3 className="mb-4 text-xl font-semibold">Training and Seminars</h3>
          <ul className="space-y-4">
            {profile.training.map((item, i) => (
              <li key={i} className="rounded-xl border border-border bg-surface p-6">
                <p className="font-semibold">{item.title}</p>
                {item.organizer && <p className="text-accent">{item.organizer}</p>}
                {item.date && <p className="mt-1 text-sm text-muted">{item.date}</p>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
