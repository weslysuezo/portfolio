import { profile } from "@/data/profile";
import { Section, TagList, dateRange } from "./ui";

export default function Experience() {
  return (
    <Section id="experience" alt>
      {/* Timeline: a line on the left with a dot for each job */}
      <ol className="relative space-y-10 border-l-2 border-border pl-6 sm:pl-8">
        {profile.experience.map((job, i) => (
          <li key={i} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-surface bg-accent sm:-left-[41px]"
            />
            <p className="text-sm font-medium text-muted">
              {dateRange(job.startDate, job.endDate)}
              {job.location && ` · ${job.location}`}
            </p>
            <h3 className="mt-1 text-xl font-semibold">{job.role}</h3>
            <p className="font-medium text-accent">{job.company}</p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-muted">
              {job.highlights.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
            {job.tech && (
              <div className="mt-4">
                <TagList items={job.tech} label={`Tools used at ${job.company}`} />
              </div>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
