import { ImageResponse } from "next/og";

export const alt = "União das Francesinhas: case study técnico por Tiago Costa";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          gap: 24,
          padding: "80px 96px",
          backgroundColor: "#09090b",
          border: "1px solid rgba(255,255,255,0.12)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#a3a3ab" }}>
          Case study técnico
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 88,
            fontWeight: 600,
            color: "#f7f7f5",
            letterSpacing: -2,
          }}
        >
          União das Francesinhas
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#a3a3ab" }}>
          Tiago Costa, Software Engineer
        </div>
      </div>
    ),
    { ...size }
  );
}
