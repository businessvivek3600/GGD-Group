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
          padding: 28,
          background: "#141517",
          borderRadius: 36,
          border: "6px solid #D89A3C",
        }}
      >
        {/* Interlocking brick-bond monogram */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", gap: 8, width: "100%", height: 24 }}>
            <div style={{ flex: 2, background: "#E5AC4E", borderRadius: 4 }} />
            <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 4 }} />
          </div>
          <div style={{ display: "flex", gap: 8, width: "100%", height: 24 }}>
            <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 4 }} />
            <div style={{ flex: 2, background: "#D89A3C", borderRadius: 4 }} />
          </div>
          <div style={{ display: "flex", gap: 8, width: "100%", height: 24 }}>
            <div style={{ flex: 2, background: "#E5AC4E", borderRadius: 4 }} />
            <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 4 }} />
          </div>
        </div>
        <div
          style={{
            color: "#FFFFFF",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.26em",
            marginTop: 18,
            fontFamily: "sans-serif",
          }}
        >
          GGD
        </div>
      </div>
    ),
    { ...size }
  );
}
