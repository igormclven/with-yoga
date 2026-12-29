import { ImageResponse } from "next/og";

export const alt =
  "Bienestar Yoga — Plantilla de bienestar con Yoga Design System y Next.js";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px",
        background:
          "radial-gradient(circle at 85% 15%, rgba(29,133,108,0.28), transparent 45%), #f7f4ea",
        color: "#1d1d1f",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: "#1d856c",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 32,
            fontWeight: 700,
          }}
        >
          Y
        </div>
        <div style={{ fontSize: 30, fontWeight: 600 }}>Bienestar Yoga</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <div
          style={{
            fontSize: 68,
            lineHeight: 1.05,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            maxWidth: 900,
          }}
        >
          Un momento para volver a ti.
        </div>
        <div style={{ fontSize: 28, color: "#5f5a50", maxWidth: 820 }}>
          Check-in diario, actividades y progreso con Yoga Design System,
          Next.js y React.
        </div>
      </div>
      <div style={{ fontSize: 22, color: "#146451", fontWeight: 600 }}>
        Plantilla base reutilizable · MIT
      </div>
    </div>,
    size,
  );
}
