import type { MetadataRoute } from "next";

import { brandColors } from "@/lib/brand-colors";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: UV Wall Printing`,
    short_name: site.name,
    description: site.description.en,
    start_url: "/",
    display: "standalone",
    background_color: brandColors.surface,
    theme_color: brandColors.surface,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
