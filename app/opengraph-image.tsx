import { ImageResponse } from "next/og";
import fs from "fs";
import path from "path";

export const runtime = "nodejs";
export const alt = "PENUMBRA 2026 | Stark Brutalist Festival";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function OgImage() {
  let base64Image = "";

  try {
    const imagePath = path.join(process.cwd(), "public/images/hero/image.jpg");
    const imageBuffer = fs.readFileSync(imagePath);
    base64Image = `data:image/jpeg;base64,${imageBuffer.toString("base64")}`;
  } catch (error) {
    console.error("Failed to read hero image from disk for OG image:", error);
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          alignItems: "flex-start",
          backgroundColor: "#000000",
          backgroundImage: base64Image ? `url(${base64Image})` : "none",
          backgroundSize: "cover",
          backgroundPosition: "center bottom",
          position: "relative",
          padding: "80px",
          border: "2px solid #ffffff",
        }}
      >
        {/* Contrast grayscale enhancement in styling */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
          }}
        />

        {/* Content layout */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            zIndex: 10,
            position: "relative",
          }}
        >
          <span
            style={{
              fontFamily: "monospace",
              fontSize: "16px",
              color: "#ffffff",
              letterSpacing: "0.3em",
              marginBottom: "12px",
              opacity: 0.6,
            }}
          >
            PALM STREET WEB // TEMPLATE
          </span>
          <h1
            style={{
              fontSize: "110px",
              fontFamily: "Impact, sans-serif",
              textTransform: "uppercase",
              color: "#ffffff",
              lineHeight: "0.85",
              margin: "0 0 16px 0",
              letterSpacing: "-0.02em",
            }}
          >
            PENUMBRA
          </h1>
          <p
            style={{
              fontFamily: "monospace",
              fontSize: "18px",
              color: "#ffffff",
              lineHeight: "1.5",
              margin: 0,
              letterSpacing: "0.08em",
              maxWidth: "850px",
              opacity: 0.9,
            }}
          >
            Three nights in the shadow of what comes next — sound, light, and machines learning to dream.
          </p>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
