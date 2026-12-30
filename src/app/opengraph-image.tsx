import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "StyleMate — Curated Outfit Discovery & Personal Styling";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadHeroDataUri(): Promise<string | null> {
  try {
    const file = await readFile(join(process.cwd(), "public/images/outfits/hero-editorial.jpg"));
    return `data:image/jpeg;base64,${file.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderStyleMateOgImage() {
  const heroUri = await loadHeroDataUri();

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          backgroundColor: "#faf9f6",
          color: "#161412",
          padding: "56px",
          gap: "48px",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              color: "#9b3b24",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#9b3b24",
              }}
            />
            <span>StyleMate Editorial</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            <div
              style={{
                fontSize: "72px",
                lineHeight: 0.98,
                fontFamily: "Georgia, serif",
                color: "#161412",
              }}
            >
              Dress the silhouette, not just the piece.
            </div>
            <div
              style={{
                fontSize: "26px",
                lineHeight: 1.4,
                color: "#544e47",
                maxWidth: "560px",
              }}
            >
              Complete outfit formulas matched to your climate, occasions, and budget.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              fontSize: "20px",
              color: "#5c564f",
            }}
          >
            <span>Explore Lookbook</span>
            <span>·</span>
            <span>Style Quiz</span>
            <span>·</span>
            <span>Direct Brand Links</span>
          </div>
        </div>

        {heroUri ? (
          <div
            style={{
              display: "flex",
              width: "390px",
              borderRadius: "24px",
              overflow: "hidden",
              backgroundColor: "#e9e4db",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroUri}
              alt="StyleMate linen summer tailoring editorial"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
              }}
            />
          </div>
        ) : null}
      </div>
    ),
    { ...size }
  );
}

export default async function OpenGraphImage() {
  return renderStyleMateOgImage();
}
