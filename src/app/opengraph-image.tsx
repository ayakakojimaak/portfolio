import { ImageResponse } from "next/og";

export const alt = "Ayaka Kojima | Front-End Developer & UI Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#fbfeff",
          color: "#121314",
        }}>
        <div style={{ fontSize: 72, fontWeight: 600 }}>Ayaka Kojima</div>
        <div style={{ fontSize: 36, marginTop: 24, color: "#828282" }}>Front-End Developer & UI Designer</div>
        <div style={{ width: 120, height: 6, background: "#1fc3cf", marginTop: 48 }} />
      </div>
    ),
    size
  );
}
