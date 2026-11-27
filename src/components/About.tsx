import Image from "next/image";
import { profile } from "@/data/profile";
import { publicFileExists } from "@/lib/files";
import { Section } from "./ui";

export default function About() {
  // The photo only shows once the file is in public/
  const showPhoto = publicFileExists(profile.photo);

  return (
    <Section id="about" alt>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_16rem]">
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {profile.about.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
        {showPhoto && profile.photo && (
          <Image
            src={profile.photo}
            alt={profile.photoAlt ?? `Photo of ${profile.name}`}
            width={256}
            height={256}
            className="order-first aspect-square w-40 rounded-2xl border border-border object-cover md:order-last md:w-64"
          />
        )}
      </div>
    </Section>
  );
}
