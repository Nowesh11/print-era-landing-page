import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import type { Locale } from "@/i18n/locales";
import { brandColors as c } from "@/lib/brand-colors";
import { site } from "@/lib/site";

/** Share image: brand panel plus a finished job (Golden Buddha & Peacocks). */
export const ogAlt = `${site.name}: ${site.tagline}. UV wall printing in Penang, Malaysia`;
export const ogSize = { width: 1200, height: 630 };

const copy: Record<Locale, { line: string; rating: string }> = {
  en: {
    line: "UV wall printing specialist · Penang, Malaysia & Singapore",
    rating: "Rated 5.0 on Google",
  },
  ms: {
    line: "Pakar cetakan dinding UV · Pulau Pinang, Malaysia & Singapura",
    rating: "Penilaian 5.0 di Google",
  },
};

export async function renderOgImage(locale: Locale) {
  const photo = await readFile(join(process.cwd(), "src/assets/og-photo.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        color: "white",
        backgroundImage: `linear-gradient(135deg, ${c.glowCyan} 0%, ${c.glowDeep} 55%, ${c.glowLavender} 100%)`,
      }}
    >
      <div
        style={{
          width: 570,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 56px 0 72px",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
          {site.name}
        </div>
        <div style={{ fontSize: 24, letterSpacing: 7, marginTop: 6 }}>
          {site.tagline.toUpperCase()}
        </div>
        <div style={{ fontSize: 30, marginTop: 40, lineHeight: 1.3 }}>
          {copy[locale].line}
        </div>
        <div style={{ fontSize: 28, marginTop: 28, opacity: 0.9 }}>
          {copy[locale].rating}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse needs <img> */}
      <img src={src} width={630} height={630} alt="" />
    </div>,
    ogSize,
  );
}
