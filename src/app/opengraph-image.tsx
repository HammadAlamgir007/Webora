import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Siftly — The Internet, Curated.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const mark = await readFile(path.join(process.cwd(), "src/app/icon.svg"), "base64");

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
          gap: 38,
          background: "#faf9f7",
          color: "#141416",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`data:image/svg+xml;base64,${mark}`} width={72} height={72} alt="" />
          <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: "-0.03em" }}>Siftly</div>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontSize: 74,
            lineHeight: 1.1,
            letterSpacing: "-0.045em",
          }}
        >
          <div>The Internet,</div>
          <div style={{ color: "#0D9488" }}>Curated.</div>
        </div>
        <div style={{ fontSize: 26, color: "#55555e" }}>
          Discover useful websites, online tools, and digital resources without the noise.
        </div>
      </div>
    ),
    { ...size }
  );
}
