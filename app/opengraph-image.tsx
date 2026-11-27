import { ImageResponse } from "next/og";

export const alt = "Portofolio Mukhamad Kalwani, Web Developer";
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
          padding: 80,
          background: "#F0FDFA",
          color: "#0F172A",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            fontWeight: 700,
            color: "#0F766E",
          }}
        >
          Portofolio
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 800,
            marginTop: 16,
          }}
        >
          Mukhamad Kalwani
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 40,
            fontWeight: 700,
            color: "#0F766E",
            marginTop: 8,
          }}
        >
          Web Developer
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#475569",
            marginTop: 32,
            maxWidth: 900,
          }}
        >
          Fresh graduate Teknik Informatika yang membangun aplikasi web dari
          rancangan database hingga rilis.
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 48,
            alignSelf: "flex-start",
            padding: "12px 28px",
            borderRadius: 999,
            background: "#0F766E",
            color: "white",
            fontSize: 26,
            fontWeight: 700,
          }}
        >
          Terbuka untuk magang
        </div>
      </div>
    ),
    { ...size }
  );
}