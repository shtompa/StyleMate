import { renderStyleMateOgImage } from "./opengraph-image";

export const alt = "StyleMate — Curated Outfit Discovery & Personal Styling";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function TwitterImage() {
  return renderStyleMateOgImage();
}
