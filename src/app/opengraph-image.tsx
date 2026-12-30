import { ImageResponse } from "next/og";

export const alt = "Goblintown — Beyond the Ordinary. Beneath the Enchanted.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social sharing card, rendered at build time. */
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "radial-gradient(ellipse at 50% 60%, #f3bd72 0%, #80613b 18%, #1c382a 45%, #101a15 75%)",
          color: "#e9d9b6",
          fontFamily: "serif",
        }}
      >
        <div style={{ fontSize: 22, letterSpacing: 10, color: "#f3bd72", display: "flex" }}>A HIDDEN KINGDOM AWAITS</div>
        <div style={{ fontSize: 128, letterSpacing: 6, marginTop: 20, color: "#e6c98e", display: "flex", textShadow: "0 6px 30px rgba(0,0,0,0.8)" }}>GOBLINTOWN</div>
        <div style={{ width: 520, height: 2, background: "#c5a46d", marginTop: 16, display: "flex" }} />
        <div style={{ fontSize: 28, letterSpacing: 6, marginTop: 26, display: "flex" }}>BEYOND THE ORDINARY · BENEATH THE ENCHANTED</div>
        <div style={{ fontSize: 22, marginTop: 40, opacity: 0.75, display: "flex" }}>Sault Ste. Marie, Ontario, Canada</div>
      </div>
    ),
    size,
  );
}
