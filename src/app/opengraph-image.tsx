import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Project 2029: Who gets a seat? Our future. Our voices. Our seat at the table.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [anton, logo] = await Promise.all([
    readFile(path.join(process.cwd(), "src/assets/fonts/anton-latin-400-normal.woff")),
    readFile(path.join(process.cwd(), "public/brand/project2029-stacked-light.svg"), "base64"),
  ]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f3e9d2", fontFamily: "Anton" }}>
        <div style={{ display: "flex", flex: 1, padding: "60px 72px", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", color: "#0b2259", fontSize: 168, lineHeight: 1, textTransform: "uppercase" }}>
            <span>Who gets</span>
            <span>a seat?</span>
            <span style={{ fontSize: 30, color: "#bf1230", marginTop: 32 }}>Our future. Our voices. Our seat at the table.</span>
          </div>
          <img alt="" src={`data:image/svg+xml;base64,${logo}`} width={300} height={303} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", height: 77 }}>
          {Array.from({ length: 11 }, (_, i) => <div key={i} style={{ height: 7, background: i % 2 === 0 ? "#bf1230" : "#ffffff" }} />)}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Anton", data: anton, weight: 400, style: "normal" }] },
  );
}
