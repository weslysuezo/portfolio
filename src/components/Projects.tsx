import Image from "next/image";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { profile, type Project } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { publicFileExists } from "@/lib/files";
import { contentIcons, GitHubIcon } from "./icons";
import { ButtonLink, Section, TagList, cardClass } from "./ui";

export default function Projects() {
  return (
    <Section id="projects">
      <div className="grid gap-8 md:grid-cols-2">
        {profile.projects.map((project, i) => (
          <article key={i} className={`${cardClass} flex flex-col`}>
            {publicFileExists(project.image) && project.image ? (
              <Image
                src={project.image}
                alt={isFilled(project.imageAlt) ? project.imageAlt : `Screenshot of ${project.name}`}
                width={1200}
                height={675}
                // object-contain shows the whole image, so diagrams aren't cropped
                className="aspect-video w-full border-b border-border bg-background object-contain"
              />
            ) : (
              <ProjectArt project={project} index={i} />
            )}

            <div className="flex flex-1 flex-col p-6 sm:p-7">
              <h3 className="text-xl font-semibold sm:text-2xl">{project.name}</h3>

              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent">The problem</h4>
              <p className="mt-1.5 text-muted">{project.problem}</p>

              <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-accent">What I built</h4>
              <p className="mt-1.5 text-muted">{project.description}</p>

              {isFilled(project.result) && (
                <p className="mt-5 rounded-xl border border-accent/30 bg-accent/5 p-3 font-medium">
                  <span className="text-accent">Result: </span>
                  {project.result}
                </p>
              )}

              <div className="mt-6">
                <TagList items={project.tech} label={`${project.name} tech`} />
              </div>

              {(isFilled(project.demoUrl) || isFilled(project.githubUrl)) && (
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {isFilled(project.demoUrl) && (
                    <ButtonLink href={project.demoUrl} icon={ExternalLink}>
                      Live Demo<span className="sr-only"> of {project.name}</span>
                    </ButtonLink>
                  )}
                  {isFilled(project.githubUrl) && (
                    <ButtonLink href={project.githubUrl} variant="secondary" icon={GitHubIcon}>
                      GitHub<span className="sr-only"> code for {project.name}</span>
                    </ButtonLink>
                  )}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

// Header graphic for projects without a screenshot: a gradient panel with the project's icon.
// The colors stay the same in light and dark mode, and the text on it is white.
const artGradients = [
  "from-[#0b1f3a] via-[#1d4ed8] to-[#0e7490]",
  "from-[#0e7490] via-[#1e40af] to-[#0b1f3a]",
];

function ProjectArt({ project, index }: { project: Project; index: number }) {
  const Icon = project.icon ? contentIcons[project.icon] : FolderGit2;
  return (
    <div
      aria-hidden="true"
      className={`relative flex aspect-[16/7] items-center justify-center overflow-hidden border-b border-border bg-linear-to-br ${artGradients[index % artGradients.length]}`}
    >
      <div className="bg-dots absolute inset-0 opacity-60 [--grid:rgb(255_255_255/0.18)]" />
      <div className="absolute h-56 w-56 rounded-full border border-white/15 transition duration-700 group-hover:scale-125" />
      <div className="absolute h-36 w-36 rounded-full border border-white/20 transition duration-700 group-hover:scale-110" />
      <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-300/30 blur-3xl" />

      <span className="relative inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-white/15 text-white shadow-2xl ring-1 ring-white/30 backdrop-blur transition duration-500 group-hover:-rotate-6 group-hover:scale-110">
        <Icon className="h-10 w-10" />
      </span>

      <span className="absolute bottom-3 left-4 font-mono text-sm font-semibold text-white/80">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}
