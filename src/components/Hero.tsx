import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { publicFileExists } from "@/lib/files";
import { ButtonLink } from "./ui";

export default function Hero() {
  const { github, linkedin } = profile.contact;
  const hasResume = publicFileExists(profile.resumeUrl);

  return (
    <section id="top" aria-labelledby="hero-heading">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h1
          id="hero-heading"
          className="text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {profile.name}
        </h1>
        <p className="mt-4 text-xl font-medium text-accent sm:text-2xl">
          {profile.title}
        </p>
        <p className="mt-6 max-w-2xl text-lg text-muted">{profile.pitch}</p>

        <div className="mt-10 flex flex-wrap gap-3">
          {hasResume && (
            <ButtonLink
              href={profile.resumeUrl}
              download={`${profile.name.replace(/[^A-Za-z]+/g, "-")}-Resume.pdf`}
            >
              Download Resume
            </ButtonLink>
          )}
          {isFilled(github) && (
            <ButtonLink href={github} variant="secondary">
              GitHub
            </ButtonLink>
          )}
          {isFilled(linkedin) && (
            <ButtonLink href={linkedin} variant="secondary">
              LinkedIn
            </ButtonLink>
          )}
          <ButtonLink href="#contact" variant={hasResume ? "secondary" : "primary"}>
            Contact
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
