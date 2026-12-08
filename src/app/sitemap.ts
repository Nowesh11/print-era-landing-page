import type { MetadataRoute } from "next";

import { localeMeta, locales } from "@/i18n/locales";
import { site } from "@/lib/site";

const url = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeMeta[l].htmlLang, url(localeMeta[l].path)]),
  );
  return locales.map((l) => ({
    url: url(localeMeta[l].path),
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
  }));
}
