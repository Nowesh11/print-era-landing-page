import type { ContentStatus } from "./types";

/** Section 4 stats strip. Copy from PDF page 4, amended Dec 2026 (website2.pdf page 7). */
export const trust = {
  title: {
    en: "Malaysia's trusted direct-to-wall UV printing specialists",
    ms: "Pakar cetakan UV terus ke dinding pilihan ramai di Malaysia",
  },
  stats: [
    {
      id: "height",
      /** Replaces "Malaysia & Singapore" ("7 m, print height, at any width"). */
      value: { en: "7 m", ms: "7 m" },
      label: {
        en: "Print height, at any width",
        ms: "Ketinggian cetakan, lebar tanpa had",
      },
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "rating",
      value: { en: "5.0", ms: "5.0" },
      label: {
        en: "5 star average client rating",
        ms: "Purata penilaian 5 bintang daripada pelanggan",
      },
      star: true,
      status: "confirmed" satisfies ContentStatus,
    },
    {
      id: "resolution",
      value: { en: "2,400 DPI", ms: "2,400 DPI" },
      label: {
        en: "Print resolution, for fine detail",
        ms: "Resolusi cetakan untuk butiran yang halus",
      },
      status: "confirmed" satisfies ContentStatus,
    },
  ],
} as const;
