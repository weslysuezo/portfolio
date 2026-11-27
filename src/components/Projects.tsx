import Image from "next/image";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { publicFileExists } from "@/lib/files";
import { ButtonLink, Section, TagList } from "./ui";

export default function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-8 md:grid-cols-2">
        {profile.projects.map((project, i) => {
          const showImage = publicFileExists(project.image);
          return (
            <article
              key={i}
              className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface"
            >
              {showImage && project.image && (
                <Image
                  src={project.image}
                  alt={
                    isFilled(project.imageAlt)
                      ? project.imageAlt
                      : `Screenshot of ${project.name}`
                  }
                  width={1200}
                  height={675}
                  className="aspect-video w-full border-b border-border object-cover"
                />
              )}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold">{project.name}</h3>
                <p className="mt-3 text-muted">{project.problem}</p>
                <p className="mt-2 text-muted">{project.description}</p>
                {project.result && (
                  <p className="mt-4 font-medium">
                    <span className="text-accent">Result: </span>
                    {project.result}
                  </p>
                )}
                <div className="mt-4">
                  <TagList items={project.tech} label={`${project.name} tech`} />
                </div>
                {(isFilled(project.demoUrl) || isFilled(project.githubUrl)) && (
                  <div className="mt-auto flex flex-wrap gap-3 pt-6">
                    {isFilled(project.demoUrl) && (
                      <ButtonLink href={project.demoUrl}>
                        Live Demo<span className="sr-only"> of {project.name}</span>
                      </ButtonLink>
                    )}
                    {isFilled(project.githubUrl) && (
                      <ButtonLink href={project.githubUrl} variant="secondary">
                        GitHub<span className="sr-only"> code for {project.name}</span>
                      </ButtonLink>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
