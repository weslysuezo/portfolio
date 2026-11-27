import { ArrowUpRight, Download, Mail, Send } from "lucide-react";
import type { ReactNode } from "react";
import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";
import { publicFileExists } from "@/lib/files";
import { resumeDownloadName } from "@/lib/resume";
import CopyEmail from "./CopyEmail";
import { GitHubIcon, LinkedInIcon } from "./icons";
import { Section } from "./ui";

// "https://www.linkedin.com/in/name" -> "linkedin.com/in/name"
const shortUrl = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Contact() {
  const { email, linkedin, github } = profile.contact;
  const hasResume = publicFileExists(profile.resumeUrl);

  return (
    <Section id="contact" alt>
      {/* A navy-to-blue panel. Colors are the same in both themes; text on it is white. */}
      <div className="reveal relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#0b1f3a] via-[#13306b] to-[#1d4ed8] p-7 text-white shadow-2xl shadow-accent/20 sm:p-12 [&_:focus-visible]:outline-white">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="bg-dots absolute inset-0 opacity-70 [--grid:rgb(255_255_255/0.12)]" />
          <div className="absolute -right-20 -top-20 h-72 w-72 animate-float rounded-full bg-cyan-400/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 animate-float-slow rounded-full bg-indigo-400/30 blur-3xl" />
          <Send className="absolute -bottom-6 right-6 h-40 w-40 -rotate-12 text-white/5" />
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <div>
            <p className="text-2xl font-bold sm:text-3xl">Let&apos;s work together</p>
            <p className="mt-4 text-lg leading-relaxed text-white/85">{profile.callToAction}</p>

            {(isFilled(email) || hasResume) && (
              <div className="mt-8 flex flex-wrap gap-3">
                {isFilled(email) && (
                  <a
                    href={`mailto:${email}`}
                    className="btn-shine group/btn relative inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0b1f3a] shadow-lg transition duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  >
                    <Mail aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover/btn:-rotate-12 group-hover/btn:scale-110" />
                    Email Me
                  </a>
                )}
                {isFilled(email) && <CopyEmail email={email} />}
                {hasResume && (
                  <a
                    href={profile.resumeUrl}
                    download={resumeDownloadName}
                    className="group/btn inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/20"
                  >
                    <Download aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
                    Download Resume
                  </a>
                )}
              </div>
            )}
          </div>

          {/* Contact links */}
          <ul className="space-y-3">
            {isFilled(email) && (
              <ContactRow href={`mailto:${email}`} icon={<Mail className="h-5 w-5" />} label="Email" value={email} />
            )}
            {isFilled(linkedin) && (
              <ContactRow href={linkedin} icon={<LinkedInIcon className="h-5 w-5" />} label="LinkedIn" value={shortUrl(linkedin)} external />
            )}
            {isFilled(github) && (
              <ContactRow href={github} icon={<GitHubIcon className="h-5 w-5" />} label="GitHub" value={shortUrl(github)} external />
            )}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function ContactRow({
  href,
  icon,
  label,
  value,
  external = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  external?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group/row flex items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur transition duration-300 hover:translate-x-1 hover:border-white/40 hover:bg-white/15"
      >
        <span aria-hidden="true" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0b1f3a] transition duration-300 group-hover/row:scale-110">
          {icon}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-semibold uppercase tracking-wider text-white/70">{label}</span>
          <span className="block font-medium [overflow-wrap:anywhere]">{value}</span>
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-5 w-5 shrink-0 text-white/60 transition duration-300 group-hover/row:-translate-y-0.5 group-hover/row:translate-x-0.5 group-hover/row:text-white"
        />
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    </li>
  );
}
