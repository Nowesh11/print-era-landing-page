import type { MetadataRoute } from "next";

import { about } from "@/content/about";
import { galleryProjects, showcaseProjects } from "@/content/projects";
import { localeMeta, locales } from "@/i18n/locales";
import { site } from "@/lib/site";

const url = (path: string) => `${site.url}${path === "/" ? "/" : path}`;

/** Update when the page content changes. */
const lastModified = new Date("2026-12-08");

const images = [
  ...showcaseProjects.map((p) => url(p.image.src)),
  ...galleryProjects.map((p) => url(p.image.src)),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    locales.map((l) => [localeMeta[l].htmlLang, url(localeMeta[l].path)]),
  );
  return locales.map((l) => ({
    url: url(localeMeta[l].path),
    lastModified,
    changeFrequency: "monthly",
    priority: l === "en" ? 1 : 0.9,
    alternates: { languages },
    images,
    videos: [
      {
        title: about.video.title.lead[l] + " " + about.video.title.emphasis[l],
        description: about.video.body[l],
        thumbnail_loc: url(about.video.poster),
        content_loc: url(about.video.sources[1]?.src ?? ""),
        duration: 19,
        publication_date: about.video.uploadDate,
      },
    ],
  }));
}
