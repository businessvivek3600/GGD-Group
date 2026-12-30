import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: "#141517",
          borderRadius: 36,
          border: "8px solid #C59D3F",
        }}
      >
        <div
          style={{
            color: "#F5D061",
            fontSize: 78,
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            fontFamily: "Georgia, serif",
          }}
        >
          GG
        </div>
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "0.28em",
            marginTop: 8,
            fontFamily: "sans-serif",
          }}
        >
          GROUP
        </div>
      </div>
    ),
    { ...size }
  );
}
