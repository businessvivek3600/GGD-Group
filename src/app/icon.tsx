import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 5,
          padding: 10,
          background: "#141517",
          borderRadius: 14,
          border: "2.5px solid #D89A3C",
        }}
      >
        {/* Top brick course */}
        <div style={{ display: "flex", gap: 4, width: "100%", height: 11 }}>
          <div style={{ flex: 2, background: "#E5AC4E", borderRadius: 2 }} />
          <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 2 }} />
        </div>
        {/* Middle brick course — interlocking offset */}
        <div style={{ display: "flex", gap: 4, width: "100%", height: 11 }}>
          <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 2 }} />
          <div style={{ flex: 2, background: "#D89A3C", borderRadius: 2 }} />
        </div>
        {/* Bottom brick course */}
        <div style={{ display: "flex", gap: 4, width: "100%", height: 11 }}>
          <div style={{ flex: 2, background: "#E5AC4E", borderRadius: 2 }} />
          <div style={{ flex: 1, background: "#FFFFFF", borderRadius: 2 }} />
        </div>
      </div>
    ),
    { ...size }
  );
}
