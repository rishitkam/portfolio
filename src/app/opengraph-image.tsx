import { ImageResponse } from "next/og";
import { profile, traits } from "@/data/profile";


export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — ${profile.role}`;

/*
  Rendered with the system sans rather than Fraunces: fetching a webfont here
  would make the production build depend on network access, and the layout
  carries the identity well enough without it.
*/
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FFFAF2",
          padding: "64px 72px",
          color: "#1A1033",
          fontFamily: "sans-serif",
        }}
      >
        {/* Sticker-book shapes */}
        <div
          style={{
            position: "absolute",
            top: -150,
            left: -110,
            width: 470,
            height: 470,
            borderRadius: 9999,
            background: "#7C3AED",
            opacity: 0.2,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -200,
            right: -90,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: "#FF3D8B",
            opacity: 0.18,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 120,
            right: 140,
            width: 280,
            height: 280,
            borderRadius: 9999,
            background: "#FFC531",
            opacity: 0.3,
            display: "flex",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: "#FFC531",
            border: "4px solid #1A1033",
            borderRadius: 999,
            padding: "10px 24px",
            alignSelf: "flex-start",
            fontSize: 24,
            fontWeight: 700,
          }}
        >
          {`👋 ${profile.wave} — ${profile.role}`}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 800,
              letterSpacing: -3,
              lineHeight: 1.02,
              maxWidth: 960,
              display: "flex",
            }}
          >
            I make small models punch way above their weight.
          </div>
          <div style={{ fontSize: 34, color: "#4F4368", display: "flex" }}>
            {profile.pitch}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {traits.map((t) => (
            <div
              key={t.label}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 4,
                background: "#ffffff",
                border: "4px solid #1A1033",
                borderRadius: 24,
                padding: "16px 26px",
              }}
            >
              <div style={{ fontSize: 16, color: "#776A90", letterSpacing: 1.5 }}>
                {t.label.toUpperCase()}
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#1A1033" }}>
                {t.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
