import { ImageResponse } from "next/og";

export const alt = "Webora — a curated index of the useful internet";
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
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
          color: "#141416",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: "#141416",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            W
          </div>
          <div style={{ fontSize: 34, letterSpacing: "-0.03em" }}>Webora</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 82,
              lineHeight: 1.02,
              letterSpacing: "-0.035em",
              maxWidth: 900,
            }}
          >
            The internet, edited.
          </div>
          <div
            style={{
              fontSize: 26,
              lineHeight: 1.45,
              color: "#55555e",
              maxWidth: 760,
              fontFamily: "Helvetica, Arial, sans-serif",
            }}
          >
            A hand-checked index of useful websites and tools. Search by task,
            compare honestly, and skip the noise.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e7e7ea",
            paddingTop: 26,
            fontSize: 20,
            color: "#71717a",
            fontFamily: "Helvetica, Arial, sans-serif",
          }}
        >
          <span>webora.app</span>
          <span>No paid placement · Privacy noted</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
