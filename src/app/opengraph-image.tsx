import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Pranav Singh Rajoria — Backend & Applied AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f8f6f0",
          color: "#203632",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          width: "100%",
          height: "100%",
          padding: "80px"
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px"
          }}
        >
          <div
            style={{
              width: "4px",
              height: "48px",
              background: "#5c8064"
            }}
          />
          <span
            style={{
              fontSize: "20px",
              fontFamily: "monospace",
              color: "#5c8064",
              letterSpacing: "0.16em",
              textTransform: "uppercase"
            }}
          >
            Pranav’s Valley
          </span>
        </div>
        <span
          style={{
            fontSize: "64px",
            fontWeight: 700,
            letterSpacing: "-0.02em"
          }}
        >
          Pranav Singh Rajoria
        </span>
        <span
          style={{
            fontSize: "28px",
            color: "#63706a",
            marginTop: "16px"
          }}
        >
          Backend & Applied AI Engineer
        </span>
        <span
          style={{
            fontSize: "18px",
            color: "#5c8064",
            marginTop: "32px",
            fontFamily: "monospace",
            letterSpacing: "0.08em"
          }}
        >
          A little valley. A lot of engineering.
        </span>
      </div>
    ),
    { ...size }
  );
}
