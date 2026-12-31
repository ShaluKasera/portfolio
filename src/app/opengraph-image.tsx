import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";
import { hero } from "@/content/home";

export const alt = `${siteConfig.name}, ${siteConfig.jobTitle.toLowerCase()}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The preview shown when the site is shared. CSS variables don't work here. */
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "#1f4fe0",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", fontSize: 36 }}>{siteConfig.name}</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 92, lineHeight: 1.05, letterSpacing: -4 }}>
        {hero.headline.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>
    </div>,
    size,
  );
}
