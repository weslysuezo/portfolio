import { Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { contentIcons } from "./icons";
import SkillIcon from "./SkillIcon";
import { IconTile, Section, TagList, cardClass } from "./ui";

export default function Skills() {
  return (
    <Section id="skills">
      <div className="grid gap-6 sm:grid-cols-2">
        {profile.skills.map((group, i) => (
          <div
            key={group.category}
            // With an odd number of groups, the last card spans both columns so there's no empty gap
            className={`${cardClass} p-6 ${i === profile.skills.length - 1 && i % 2 === 0 ? "sm:col-span-2" : ""}`}
          >
            <div className="mb-5 flex items-center gap-4">
              <IconTile icon={group.icon ? contentIcons[group.icon] : Sparkles} />
              <div>
                <h3 className="text-lg font-semibold">{group.category}</h3>
                <p className="text-sm text-muted">
                  {group.skills.length} {group.skills.length === 1 ? "skill" : "skills"}
                </p>
              </div>
            </div>
            <TagList
              items={group.skills}
              label={`${group.category} skills`}
              renderIcon={(skill) => <SkillIcon name={skill} />}
            />
          </div>
        ))}
      </div>
    </Section>
  );
}
