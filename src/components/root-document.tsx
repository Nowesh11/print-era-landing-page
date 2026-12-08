import type { Metadata, Viewport } from "next";
import { Inter, Lexend } from "next/font/google";

import { LocaleProvider } from "@/components/locale-provider";
import { type Locale, localeMeta, locales } from "@/i18n/locales";
import { ui } from "@/i18n/ui";
import { brandColors } from "@/lib/brand-colors";
import { site } from "@/lib/site";

import "@/app/globals.css";

// Body text
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Headings: geometric sans closest to the "Print Era" wordmark
// (single-storey "a", angled "t" terminal, wide round bowls).
const lexend = Lexend({
  variable: "--font-lexend",
  subsets: ["latin"],
  display: "swap",
});

/** Page metadata for one language, with links to the other. */
export function localeMetadata(locale: Locale): Metadata {
  const path = localeMeta[locale].path;
  return {
    metadataBase: new URL(site.url),
    title: {
      default: site.title[locale],
      template: `%s | ${site.name}`,
    },
    description: site.description[locale],
    applicationName: site.name,
    keywords: [...site.keywords[locale]],
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    category: "Home & Garden",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-video-preview": -1,
        "max-snippet": -1,
      },
    },
    // Google Search Console "HTML tag" method: paste the content="…" value
    // into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION on Vercel.
    verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
      : undefined,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      ],
      apple: "/icons/apple-touch-icon.png",
    },
    openGraph: {
      type: "website",
      title: site.title[locale],
      description: site.description[locale],
      siteName: site.name,
      locale: localeMeta[locale].ogLocale,
      alternateLocale: locales
        .filter((l) => l !== locale)
        .map((l) => localeMeta[l].ogLocale),
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: site.title[locale],
      description: site.description[locale],
    },
    alternates: {
      canonical: path,
      languages: {
        ...Object.fromEntries(
          locales.map((l) => [localeMeta[l].htmlLang, localeMeta[l].path]),
        ),
        "x-default": "/",
      },
    },
  };
}

export const viewport: Viewport = {
  themeColor: brandColors.surface,
  colorScheme: "light",
};

/** The `<html>` shell shared by the English and Bahasa Melayu root layouts. */
export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html
      lang={localeMeta[locale].htmlLang}
      className={`${inter.variable} ${lexend.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="glass-strong sr-only z-50 px-5 py-3 text-sm font-semibold focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {ui[locale].skipToContent}
        </a>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
