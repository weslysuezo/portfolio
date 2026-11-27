import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { ButtonLink, Section } from "./ui";

export default function Contact() {
  const { email, linkedin, github } = profile.contact;
  const { availability } = profile;

  return (
    <Section id="contact" alt>
      <div className="max-w-2xl">
        <p className="text-lg text-muted">
          Open to {availability.targetRoles.join(" and ")} roles. Available from{" "}
          {availability.startDate} in {availability.location} (
          {availability.workSetup}).
        </p>
        <p className="mt-4 text-lg text-muted">{profile.callToAction}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          {isFilled(email) && (
            <ButtonLink href={`mailto:${email}`}>Email Me</ButtonLink>
          )}
          {isFilled(linkedin) && (
            <ButtonLink href={linkedin} variant="secondary">
              LinkedIn
            </ButtonLink>
          )}
          {isFilled(github) && (
            <ButtonLink href={github} variant="secondary">
              GitHub
            </ButtonLink>
          )}
        </div>

        {isFilled(email) && (
          <p className="mt-6 text-muted">
            Email:{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-accent underline-offset-4 hover:underline"
            >
              {email}
            </a>
          </p>
        )}
      </div>
    </Section>
  );
}
