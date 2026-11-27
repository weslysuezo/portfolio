"use client";

// Inline script that runs while the HTML loads (before first paint).
// On the client it renders as text/plain, which stops React's dev warning about <script> tags.
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
