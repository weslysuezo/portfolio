import { profile } from "@/data/profile";
import { isFilled } from "@/lib/content";

// The site's public address, used for share links, robots.txt, and the sitemap.
// 1. NEXT_PUBLIC_SITE_URL if you set it (e.g. a custom domain).
// 2. Otherwise Vercel's production address, which Vercel provides automatically.
// 3. Otherwise localhost for local development.
function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteUrl = getSiteUrl().replace(/\/$/, "");

export const siteTitle = `${profile.name} | ${profile.title}`;

// Uses the pitch once it is filled in; until then, a plain description built from true facts.
export const siteDescription = isFilled(profile.pitch)
  ? profile.pitch
  : `Portfolio of ${profile.name}, ${profile.title}. Projects, skills, experience, and contact details.`;
