import type { Metadata } from "next";
import { Inter, Lexend } from "next/font/google";
import Link from "next/link";

import { site } from "@/lib/site";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

/** 404 for any unmatched URL (the site has one root layout per language). */
export default function GlobalNotFound() {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="on-media grid min-h-full place-items-center bg-gradient-hero px-4 text-center">
        <main className="flex max-w-md flex-col items-center gap-4">
          <p className="text-sm font-semibold tracking-[0.18em] uppercase">
            404
          </p>
          <h1 className="text-title font-semibold">Page not found</h1>
          <p className="text-white/85">
            This wall is still blank. Halaman tidak ditemui.
          </p>
          <div className="mt-2 flex gap-3">
            <Link
              href="/"
              className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink"
            >
              Home
            </Link>
            <Link
              href="/ms"
              className="glass-pill px-5 py-2.5 text-sm font-semibold"
            >
              Laman utama
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
