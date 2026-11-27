// Logos for skills and tools, shown in the skill tags.
// - Brand logos come from simple-icons (each logo is a trademark of its owner).
// - Skills without a brand logo use a matching lucide icon.
// To add a logo for a new skill, add its name (lowercase) to `brands` or `generic` below.

import type { CSSProperties } from "react";
import {
  Bot,
  BrainCircuit,
  BrickWallFire,
  Coffee,
  DatabaseZap,
  Images,
  MessageSquareCode,
  MessagesSquare,
  MonitorPlay,
  Network,
  ScanEye,
  ServerCog,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Webhook,
  type LucideIcon,
} from "lucide-react";
import {
  siCloudflare,
  siCss,
  siDart,
  siExpress,
  siFirebase,
  siFlutter,
  siGooglegemini,
  siHtml5,
  siJavascript,
  siLaravel,
  siMysql,
  siNvidia,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siYolo,
  type SimpleIcon,
} from "simple-icons";

const brands: Record<string, SimpleIcon> = {
  python: siPython,
  php: siPhp,
  javascript: siJavascript,
  dart: siDart,
  html: siHtml5,
  css: siCss,
  react: siReact,
  "react.js": siReact,
  laravel: siLaravel,
  express: siExpress,
  "express.js": siExpress,
  flutter: siFlutter,
  mysql: siMysql,
  postgresql: siPostgresql,
  firebase: siFirebase,
  cloudflare: siCloudflare,
  yolov8: siYolo,
  "google gemini": siGooglegemini,
  "nvidia nemotron": siNvidia,
};

const generic: Record<string, LucideIcon> = {
  sql: DatabaseZap,
  "deep learning": BrainCircuit,
  "prompt engineering": MessageSquareCode,
  "openai gpt": Bot, // simple-icons no longer includes the OpenAI logo
  java: Coffee, // simple-icons no longer includes the Java logo; the coffee cup is Java's classic symbol
  "computer vision": ScanEye,
  "image processing": Images,
  "llm application development": MessagesSquare,
  "rest apis": Webhook,
  mediamtx: MonitorPlay, // video streaming server, no logo available
  "cybersecurity fundamentals": ShieldCheck,
  "firewall configuration": BrickWallFire,
  "unified threat management": ShieldAlert,
  networking: Network,
  "system administration": ServerCog,
};

// "Laravel (PHP)" -> "laravel"
const normalize = (name: string) => name.replace(/\s*\(.*\)\s*$/, "").trim().toLowerCase();

// ---------- Brand colors that stay visible in both themes ----------

const TAG_BACKGROUND = { light: "#f3f6fb", dark: "#0e1c33" }; // --surface in each theme
const MIN_CONTRAST = 2.2; // logos are decorative, but should still be easy to see

function luminance(hex: string): number {
  const h = hex.replace("#", "");
  const channel = (i: number) => {
    const v = parseInt(h.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** Uses the brand color, except in a theme where it would be too faint (then the text color). */
function colorClass(hex: string): string {
  const okLight = contrast(hex, TAG_BACKGROUND.light) >= MIN_CONTRAST;
  const okDark = contrast(hex, TAG_BACKGROUND.dark) >= MIN_CONTRAST;
  if (okLight && okDark) return "text-(--brand)";
  if (okLight) return "text-(--brand) dark:text-foreground";
  if (okDark) return "text-foreground dark:text-(--brand)";
  return "text-foreground";
}

const motion = "h-4 w-4 shrink-0 transition-transform duration-300 group-hover/tag:-rotate-6 group-hover/tag:scale-125";

/** The logo or icon for a skill name. Decorative: the skill's name is always shown next to it. */
export default function SkillIcon({ name }: { name: string }) {
  const key = normalize(name);
  const brand = brands[key];

  if (brand) {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="currentColor"
        className={`${motion} ${colorClass(brand.hex)}`}
        style={{ "--brand": `#${brand.hex}` } as CSSProperties}
      >
        <path d={brand.path} />
      </svg>
    );
  }

  const Icon = generic[key] ?? Sparkles;
  return <Icon aria-hidden="true" className={`${motion} text-accent`} />;
}
