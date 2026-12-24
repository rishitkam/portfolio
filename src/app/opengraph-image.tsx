import { ImageResponse } from "next/og";
import { me } from "@/data/work";

export const alt = `${me.name}. ${me.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#f6f5f1", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: 80, fontSize: 60, letterSpacing: -1.5 }}>
        <div style={{ color: "#14171a" }}>{me.name}</div>
        <div style={{ color: "#6a7076" }}>{me.title}</div>
      </div>
    ),
    size,
  );
}
