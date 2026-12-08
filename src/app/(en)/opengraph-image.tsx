import { ogAlt, ogSize, renderOgImage } from "@/components/og-image";

export const alt = ogAlt;
export const size = ogSize;
export const contentType = "image/png";

export default async function OpengraphImage() {
  return renderOgImage("en");
}
