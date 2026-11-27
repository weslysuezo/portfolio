// Simple per-visitor rate limiting, kept in server memory.
//
// Limits: a short burst limit and a daily limit per visitor (by IP address).
// Note: on Vercel, memory is per server instance and resets on cold starts,
// so this is a basic guard against abuse, not an exact count. Gemini's own
// free-tier limits (or a spending cap, if you turn on billing) are the real safety net.

const WINDOWS = [
  { name: "minute", ms: 60_000, max: 5 },
  { name: "day", ms: 24 * 60 * 60_000, max: 50 },
] as const;

const MAX_TRACKED_VISITORS = 5000;

// visitor id -> timestamps of their recent requests
const hits = new Map<string, number[]>();

export type RateLimitResult = { ok: true } | { ok: false; retryAfterSeconds: number };

export function checkRateLimit(visitorId: string, now = Date.now()): RateLimitResult {
  const longest = WINDOWS[WINDOWS.length - 1].ms;
  const recent = (hits.get(visitorId) ?? []).filter((t) => now - t < longest);

  for (const window of WINDOWS) {
    const inWindow = recent.filter((t) => now - t < window.ms);
    if (inWindow.length >= window.max) {
      const oldest = inWindow[0];
      hits.set(visitorId, recent);
      return {
        ok: false,
        retryAfterSeconds: Math.max(1, Math.ceil((oldest + window.ms - now) / 1000)),
      };
    }
  }

  recent.push(now);
  hits.set(visitorId, recent);

  // Keep memory bounded: drop the oldest visitors once the map gets large.
  if (hits.size > MAX_TRACKED_VISITORS) {
    const firstKey = hits.keys().next().value;
    if (firstKey !== undefined) hits.delete(firstKey);
  }

  return { ok: true };
}

/** Best-effort visitor id from the request's IP headers (set by Vercel and most proxies). */
export function getVisitorId(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return headers.get("x-real-ip") ?? "unknown";
}
