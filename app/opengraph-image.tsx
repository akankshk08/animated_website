import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { brand, location } from "@/config/brand";
import { heroContent } from "@/config/content";

export const alt = `${brand.wordmark} — ${heroContent.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card, generated at build time: the opening photo, the headline and the brand. */
export default function OpengraphImage() {
  const root = process.cwd();
  const fraunces = fs.readFileSync(path.join(root, "assets/fonts/Fraunces-SemiBold.ttf"));
  const photo = `data:image/jpeg;base64,${fs.readFileSync(path.join(root, "public/images/story-cooking.jpg")).toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#121411", color: "#F3EDE1", position: "relative" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={760} height={630} style={{ position: "absolute", right: 0, top: 0, width: 760, height: 630, objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            background: "linear-gradient(90deg, #121411 0%, #121411 38%, rgba(18,20,17,0.55) 60%, rgba(18,20,17,0) 85%)",
          }}
        />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: "100%" }}>
          <div style={{ display: "flex", fontFamily: "Fraunces", fontSize: 30, letterSpacing: -0.3 }}>{brand.wordmark}</div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            {heroContent.headline.map((line) => (
              <div key={line} style={{ display: "flex", fontFamily: "Fraunces", fontSize: 104, lineHeight: 0.92, letterSpacing: -3.5 }}>
                {line}
              </div>
            ))}
            <div style={{ display: "flex", marginTop: 34, fontSize: 26, color: "#C2A066" }}>
              {`Mangalorean food truck · ${location.city}`}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" }] }
  );
}
