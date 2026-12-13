import { ImageResponse } from "next/og";

// The preview card shown when a link to the site is shared.
export const alt = "GrindUp Digital: creative content, strategy and custom systems";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "linear-gradient(135deg, #09090b 45%, #2a1f5c)", color: "white" }}>
        <div style={{ fontSize: 40, color: "#a1a1aa" }}>GrindUp Digital</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 96, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>
          <span>Build a brand</span>
          <span>ready to grow.</span>
        </div>
        <div style={{ fontSize: 36, marginTop: 36, color: "#d4d4d8" }}>Content, strategy, automation and custom systems</div>
      </div>
    ),
    size,
  );
}
