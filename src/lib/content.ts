// Small helpers for reading src/data/profile.ts.

/** True when a value has been filled in (not empty and not a "TODO" placeholder). */
export function isFilled(value: string | undefined): value is string {
  return !!value && value.trim() !== "" && !value.startsWith("TODO");
}
