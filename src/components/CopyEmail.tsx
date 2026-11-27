"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

// Copies the email address to the clipboard and confirms with a checkmark.
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  // Go back to "Copy email" after a moment
  useEffect(() => {
    if (state === "idle") return;
    const timer = setTimeout(() => setState("idle"), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
    } catch {
      setState("failed"); // clipboard blocked by the browser
    }
  }

  const label = { idle: "Copy email", copied: "Copied!", failed: "Couldn't copy" }[state];

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/20"
    >
      {state === "copied" ? (
        <Check aria-hidden="true" className="h-4 w-4 text-emerald-300" />
      ) : (
        <Copy aria-hidden="true" className="h-4 w-4" />
      )}
      {label}
      {/* Announces the result to screen readers */}
      <span role="status" className="sr-only">
        {state === "copied" ? "Email address copied" : state === "failed" ? "Couldn't copy the email address" : ""}
      </span>
    </button>
  );
}
