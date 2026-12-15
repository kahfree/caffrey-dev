import { ImageResponse } from "next/og";

export const dynamic = 'force-static';

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#fbfaf7",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "center",
          padding: "80px",
        }}
      >
        <div style={{ color: "#1c1917", fontSize: 80, fontWeight: 600, lineHeight: 1.1 }}>
          Ethan Caffrey
        </div>
        <div style={{ color: "#78716c", fontSize: 36, marginTop: 24 }}>
          Full-stack Engineer
        </div>
        <div style={{ color: "#736c67", fontSize: 24, marginTop: 16 }}>
          caffrey.dev
        </div>
      </div>
    ),
    size
  );
}
