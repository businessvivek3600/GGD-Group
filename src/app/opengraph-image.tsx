import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const alt =
  "GGD GROUP PTY LTD — Building Your Vision, Creating Your Future.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

function getHeroDataUrl(): string | null {
  try {
    const imgPath = path.join(
      process.cwd(),
      "public",
      "images",
      "hero-architecture.jpg"
    );
    const buf = fs.readFileSync(imgPath);
    return `data:image/jpeg;base64,${buf.toString("base64")}`;
  } catch {
    return null;
  }
}

export default function OpenGraphImage() {
  const heroSrc = getHeroDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          position: "relative",
          background: "#141517",
          overflow: "hidden",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Background architectural photograph */}
        {heroSrc && (
          <img
            src={heroSrc}
            alt=""
            style={{
              position: "absolute",
              right: 0,
              top: 0,
              width: "760px",
              height: "630px",
              objectFit: "cover",
            }}
          />
        )}

        {/* Luxury dark obsidian gradient fade for crystal-clear typography */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(90deg, #141517 0%, #141517 44%, rgba(20,21,23,0.88) 58%, rgba(20,21,23,0.28) 100%)",
          }}
        />

        {/* Delicate gold outer frame */}
        <div
          style={{
            position: "absolute",
            inset: "24px",
            border: "1px solid rgba(197,157,63,0.45)",
            display: "flex",
          }}
        />

        {/* Left Content Column */}
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "760px",
            padding: "64px 72px",
          }}
        >
          {/* Brand Header */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 12,
                border: "3px solid #DFC276",
                background: "rgba(20,21,23,0.92)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#F5D061",
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "-0.03em",
              }}
            >
              GG
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  color: "#FFFFFF",
                  fontSize: 28,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  lineHeight: 1.1,
                }}
              >
                GGD GROUP
              </div>
              <div
                style={{
                  color: "#DFC276",
                  fontSize: 13,
                  letterSpacing: "0.24em",
                  marginTop: 5,
                  fontFamily: "sans-serif",
                }}
              >
                PTY LTD · BUILDING &amp; CONSTRUCTION
              </div>
            </div>
          </div>

          {/* Headline */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                color: "#DFC276",
                fontSize: 14,
                letterSpacing: "0.24em",
                marginBottom: 18,
                fontFamily: "sans-serif",
              }}
            >
              PARK RIDGE, QUEENSLAND · AUSTRALIA
            </div>
            <div
              style={{
                color: "#FFFFFF",
                fontSize: 60,
                fontWeight: 700,
                lineHeight: 1.08,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <span>Building Your Vision,</span>
              <span style={{ display: "flex", gap: 14 }}>
                <span>Creating Your</span>
                <span style={{ color: "#DFC276" }}>Future.</span>
              </span>
            </div>
            <div
              style={{
                color: "rgba(255,255,255,0.78)",
                fontSize: 20,
                marginTop: 22,
                fontFamily: "sans-serif",
                lineHeight: 1.45,
                maxWidth: 560,
              }}
            >
              Luxury Residential, Commercial, Renovations, Civil Engineering
              &amp; General Contracting.
            </div>
          </div>

          {/* Footer Location Bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              color: "#DFC276",
              fontSize: 15,
              letterSpacing: "0.14em",
              fontFamily: "sans-serif",
            }}
          >
            <div
              style={{
                width: 36,
                height: 2,
                background: "#C59D3F",
                display: "flex",
              }}
            />
            <span>20 MEXICANUS DR, PARK RIDGE QLD 4125</span>
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
