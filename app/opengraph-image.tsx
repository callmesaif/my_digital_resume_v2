import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Saif ur Rehman — Full-Stack Developer & Digital Strategist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{
        display: "flex",
        width: "100%",
        height: "100%",
        padding: "72px",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "linear-gradient(135deg, #030712 0%, #0b1b38 100%)",
        color: "#e7edf8",
        fontFamily: "Arial",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ display: "flex", width: 58, height: 58, borderRadius: 18, alignItems: "center", justifyContent: "center", background: "#1d4ed8", fontSize: 27, fontWeight: 800 }}>SR</div>
          <span style={{ color: "#93c5fd", fontSize: 22, letterSpacing: 5 }}>PORTFOLIO / 2026</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 68, fontWeight: 800, letterSpacing: -3 }}>Saif ur Rehman</div>
          <div style={{ color: "#60a5fa", fontSize: 34, fontWeight: 700 }}>Full-Stack Developer &amp; Digital Strategist</div>
          <div style={{ color: "#a9b6c9", fontSize: 23 }}>Building useful digital products and engaging online experiences.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#8291a8", fontSize: 19 }}>
          <span>Next.js · React · Digital Strategy</span><span>Pakistan · Worldwide</span>
        </div>
      </div>
    ),
    size
  );
}
