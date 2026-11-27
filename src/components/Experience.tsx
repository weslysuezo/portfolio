import { Briefcase, Building2, CalendarDays, CircleCheck, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { IconTile, Section, TagList, cardClass, dateRange } from "./ui";

export default function Experience() {
  return (
    <Section id="experience" alt>
      {/* Timeline: a gradient line on the left with an icon for each job */}
      <ol className="relative space-y-10">
        {profile.experience.map((job, i) => (
          <li key={i} className="relative pl-14 sm:pl-20">
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-[1.35rem] top-12 w-0.5 rounded-full bg-linear-to-b from-accent via-border to-transparent"
            />
            <span className="absolute left-0 top-0">
              <IconTile icon={Briefcase} />
            </span>

            <div className={`${cardClass} p-6 sm:p-8`}>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays aria-hidden="true" className="h-4 w-4 text-accent" />
                  {dateRange(job.startDate, job.endDate)}
                </span>
                {job.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin aria-hidden="true" className="h-4 w-4 text-accent" />
                    {job.location}
                  </span>
                )}
              </p>
              <h3 className="mt-3 text-xl font-semibold sm:text-2xl">{job.role}</h3>
              <p className="mt-1 inline-flex items-center gap-1.5 font-medium text-accent">
                <Building2 aria-hidden="true" className="h-4 w-4" />
                {job.company}
              </p>
              <ul className="mt-5 space-y-3 text-muted">
                {job.highlights.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <CircleCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-accent-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              {job.tech && (
                <div className="mt-6">
                  <TagList items={job.tech} label={`Tools used at ${job.company}`} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
