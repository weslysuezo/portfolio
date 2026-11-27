import { profile } from "@/data/profile";
import { Section, TagList } from "./ui";

export default function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.skills.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="mb-4 text-lg font-semibold">{group.category}</h3>
            <TagList items={group.skills} label={`${group.category} skills`} />
          </div>
        ))}
      </div>
    </Section>
  );
}
