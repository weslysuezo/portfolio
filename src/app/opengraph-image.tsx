import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

// Link-preview image shown when the site is shared (LinkedIn, Messenger, X, etc.).
// Generated at build time from the content file.

export const alt = `${profile.name}, ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0b1f3a",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 700, letterSpacing: -2 }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 24, fontSize: 40, color: "#93c5fd" }}>
          {profile.title}
        </div>
        <div
          style={{
            marginTop: 56,
            width: 120,
            height: 8,
            borderRadius: 4,
            background: "#ffffff",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
