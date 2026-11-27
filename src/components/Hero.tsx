import { Brain, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { contentIcons, GitHubIcon, LinkedInIcon } from "./icons";
import { ButtonLink } from "./ui";

export default function Hero() {
  const { github, linkedin } = profile.contact;

  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      <HeroBackground />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-20 sm:px-6 sm:py-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          {/* Status pill */}
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-3 py-1.5 text-sm font-medium text-muted shadow-sm backdrop-blur">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-emerald-500" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            Open to {profile.availability.targetRoles.join(" and ")} roles
          </p>

          <h1 id="hero-heading" className="mt-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-5 flex items-start gap-2 text-xl font-semibold text-accent sm:text-2xl">
            <Sparkles aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            {profile.title}
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.pitch}</p>

          {/* The resume download lives in the navbar (phone menu on small screens) and the Contact section */}
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="#contact" icon={Mail}>
              Get in Touch
            </ButtonLink>
            {isFilled(github) && (
              <ButtonLink href={github} variant="secondary" icon={GitHubIcon}>
                GitHub
              </ButtonLink>
            )}
            {isFilled(linkedin) && (
              <ButtonLink href={linkedin} variant="secondary" icon={LinkedInIcon}>
                LinkedIn
              </ButtonLink>
            )}
          </div>

          {/* Highlight chips */}
          <ul className="mt-10 flex flex-wrap gap-3" aria-label="Highlights">
            {profile.highlights.map((item) => {
              const Icon = contentIcons[item.icon];
              return (
                <li
                  key={item.text}
                  className="group inline-flex items-center gap-2 rounded-xl border border-border bg-card/70 px-3 py-2 text-sm font-medium shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-accent/60"
                >
                  <Icon aria-hidden="true" className="h-4 w-4 text-accent transition-transform duration-300 group-hover:scale-125" />
                  {item.text}
                </li>
              );
            })}
          </ul>
        </div>

        <CodeCard />
      </div>
    </section>
  );
}

/** Dotted grid and soft glowing shapes behind the hero. Decorative only. */
function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_0%,black,transparent)]" />
      <div className="absolute -left-32 -top-32 h-96 w-96 animate-float rounded-full bg-accent/25 blur-3xl" />
      <div className="absolute -right-24 top-24 h-[28rem] w-[28rem] animate-float-slow rounded-full bg-accent-2/20 blur-3xl" />
      <div className="absolute -bottom-40 left-1/3 h-80 w-80 animate-float rounded-full bg-indigo-500/15 blur-3xl" />
    </div>
  );
}

// ---------- Code window graphic ----------
// A small "code file" describing Wesly, built from profile.ts so it always matches the page.

function firstSkills(categoryStart: string, count: number): string[] {
  const group = profile.skills.find((g) => g.category.toLowerCase().startsWith(categoryStart));
  return group ? group.skills.slice(0, count) : [];
}

type Value = string | string[];

const codeEntries: [string, Value][] = (
  [
    ["role", profile.availability.targetRoles[0] ?? ""],
    ["languages", firstSkills("programming", 3)],
    ["ai", firstSkills("ai", 2)],
    ["built", profile.projects.map((p) => p.name)],
    ["openTo", profile.availability.workSetup],
  ] as [string, Value][]
).filter(([, value]) => value.length > 0);

const str = (text: string) => <span className="text-emerald-700 dark:text-emerald-300">&quot;{text}&quot;</span>;
const punct = (text: string) => <span className="text-muted">{text}</span>;

function CodeValue({ value }: { value: Value }) {
  if (typeof value === "string") return str(value);
  const inline = value.join(", ").length < 32;
  if (inline) {
    return (
      <>
        {punct("[")}
        {value.map((item, i) => (
          <span key={item}>
            {str(item)}
            {i < value.length - 1 && punct(", ")}
          </span>
        ))}
        {punct("]")}
      </>
    );
  }
  return (
    <>
      {punct("[")}
      {value.map((item) => (
        <span key={item} className="block pl-4">
          {str(item)}
          {punct(",")}
        </span>
      ))}
      {punct("]")}
    </>
  );
}

function CodeCard() {
  const variable = profile.name.split(" ")[0].toLowerCase();
  return (
    // Hidden from screen readers: everything in it is already on the page as normal text
    <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-md sm:block lg:max-w-none">
      <div className="absolute -inset-6 rounded-[2rem] bg-linear-to-br from-accent/30 via-accent-2/20 to-transparent blur-2xl" />

      <div className="relative animate-float rounded-2xl border border-border bg-card/90 shadow-2xl shadow-accent/10 backdrop-blur [animation-duration:11s]">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" />
          <span className="h-3 w-3 rounded-full bg-amber-400" />
          <span className="h-3 w-3 rounded-full bg-emerald-400" />
          <span className="ml-3 font-mono text-xs text-muted">{variable}.ts</span>
        </div>
        <pre className="overflow-hidden px-5 py-5 font-mono text-[13px] leading-7 sm:text-sm">
          <span className="text-violet-700 dark:text-violet-300">const</span>{" "}
          <span className="text-accent">{variable}</span> {punct("= {")}
          {codeEntries.map(([key, value]) => (
            <span key={key} className="block pl-4">
              <span className="text-accent-2">{key}</span>
              {punct(": ")}
              <CodeValue value={value} />
              {punct(",")}
            </span>
          ))}
          {punct("};")}
          <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 animate-blink bg-accent" />
        </pre>
      </div>

      {/* Floating icon badges */}
      <span className="absolute -right-3 -top-5 inline-flex h-12 w-12 animate-float items-center justify-center rounded-2xl bg-linear-to-br from-accent to-accent-2 text-primary-foreground shadow-xl [animation-delay:-3s]">
        <Brain className="h-6 w-6" />
      </span>
      <span className="absolute -bottom-6 -left-4 inline-flex h-12 w-12 animate-float-slow items-center justify-center rounded-2xl border border-border bg-card text-accent shadow-xl">
        <ShieldCheck className="h-6 w-6" />
      </span>
    </div>
  );
}
