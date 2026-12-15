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
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 42,
          background: "linear-gradient(145deg, #0f1b2d 0%, #050b14 55%, #02060c 100%)",
          border: "4px solid rgba(255, 255, 255, 0.28)",
          color: "#ffffff",
          fontSize: 78,
          fontWeight: 800,
          letterSpacing: -3,
          position: "relative",
        }}
      >
        <span>JD</span>
        <div
          style={{
            position: "absolute",
            top: 28,
            right: 28,
            width: 22,
            height: 22,
            borderRadius: 999,
            background: "#fc5000",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
