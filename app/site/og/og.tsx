import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/** Share image size used by every opengraph-image file. */
export const OG_SIZE = { width: 1200, height: 630 };

const DIR = join(process.cwd(), "app/site/og");

/** The SA mark from app/icon.svg, recoloured for the dark card, as a data URI. */
async function mark() {
  const svg = await readFile(join(process.cwd(), "app/icon.svg"), "utf8");
  const group = svg.match(/<g class="mark"[\s\S]*?<\/g>/)?.[0] ?? "";
  const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="112 333 800 360"><g fill="#f9f8f6">${group.replace(/class="mark"/, "")}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(out).toString("base64")}`;
}

/**
 * The site's share card: dark neutral surface, the SA mark and name, an optional gold eyebrow (the category), the page
 * title in Manrope and a muted description. Colours are the theme's neutral-950, neutral-50, brand-500 and gold-400.
 */
export async function ogImage({ eyebrow, title, description }: { eyebrow?: string; title: string; description?: string }) {
  const [logo, medium, semibold] = await Promise.all([mark(), readFile(join(DIR, "manrope-500.woff")), readFile(join(DIR, "manrope-600.woff"))]);
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#121110", color: "#faf9f7", padding: "72px 80px", fontFamily: "Manrope" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img */}
          <img src={logo} width={80} height={36} alt="" />
          <span style={{ fontSize: 30, fontWeight: 500, color: "#bfb39d" }}>Sameer Design System</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", marginTop: "auto", gap: 22 }}>
          {eyebrow && <span style={{ fontSize: 28, fontWeight: 600, color: "#c9a24b" }}>{eyebrow}</span>}
          <span style={{ fontSize: title.length > 28 ? 64 : 80, fontWeight: 600, lineHeight: 1.05, letterSpacing: -1.5 }}>{title}</span>
          {description && (
            <span style={{ fontSize: 30, fontWeight: 500, lineHeight: 1.35, color: "#bfb39d", maxWidth: 1000 }}>
              {description.length > 140 ? `${description.slice(0, 137).replace(/\s+\S*$/, "")}…` : description}
            </span>
          )}
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Manrope", data: medium, weight: 500, style: "normal" },
        { name: "Manrope", data: semibold, weight: 600, style: "normal" },
      ],
    },
  );
}
