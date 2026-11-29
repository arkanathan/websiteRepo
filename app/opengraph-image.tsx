import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Nathan Dava Arkananta — Presales Security & AI"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#16181D",
          color: "#ECECEA",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "20px", color: "#8CC1B0" }}>
          <div style={{ width: "10px", height: "10px", backgroundColor: "#8CC1B0", borderRadius: "2px" }} />
          <span>Presales Security · PSI Development Program · Jakarta, ID</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div style={{ fontSize: "64px", lineHeight: 1.08, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Nathan Dava Arkananta
          </div>
          <div style={{ fontSize: "28px", lineHeight: 1.4, color: "#A4A8B0" }}>
            Bridging enterprise security, applied AI, and clear human communication.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(236,236,234,0.16)",
            paddingTop: "28px",
            fontSize: "20px",
            color: "#A4A8B0",
          }}
        >
          <div style={{ display: "flex", gap: "36px" }}>
            <span>AWANG-AI · 2nd Place OJK 2025</span>
            <span>TEDxTelkom University · Speaker 2026</span>
          </div>
          <div
            style={{
              backgroundColor: "#7EA8E6",
              color: "#16181D",
              padding: "8px 18px",
              borderRadius: "6px",
              fontWeight: 600,
            }}
          >
            nathandava.vercel.app
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
