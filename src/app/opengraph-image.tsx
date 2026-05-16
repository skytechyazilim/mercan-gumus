import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Mercan Gümüş — 925 Ayar Modern Lüks Gümüş Takı";

export default function OG() {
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
          background:
            "linear-gradient(135deg, #F8C8DC 0%, #C7E0F4 30%, #E1D5F2 60%, #F4E1B8 100%)",
          color: "#1a1a1a",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(255,255,255,0.35)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 120,
            top: 180,
            width: 280,
            height: 280,
            borderRadius: 9999,
            background:
              "radial-gradient(circle at 30% 30%, #ffffff 0%, #e2e2e6 40%, #b8b8bc 100%)",
            opacity: 0.7,
          }}
        />
        <div
          style={{
            position: "relative",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <p
            style={{
              fontSize: 22,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#5a5a5e",
              marginBottom: 12,
            }}
          >
            Sedeflerin İzinde
          </p>
          <h1 style={{ fontSize: 110, lineHeight: 1, margin: 0 }}>
            MERCAN GÜMÜŞ
          </h1>
          <p
            style={{
              fontSize: 26,
              fontStyle: "italic",
              color: "#5a5a5e",
              marginTop: 18,
            }}
          >
            925 Ayar · Modern Lüks
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}
