import { ImageResponse } from "next/og";

export function renderIcon(size: number, rounded = false) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#2b7bff,#1555c4)",
          borderRadius: rounded ? size * 0.22 : 0,
          color: "#fff",
          fontWeight: 800,
          fontSize: size * 0.56,
          letterSpacing: -size * 0.02,
          fontFamily: "sans-serif",
        }}
      >
        r
      </div>
    ),
    { width: size, height: size },
  );
}
