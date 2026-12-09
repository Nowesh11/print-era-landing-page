import { about } from "@/content/about";
import { publishableTestimonials } from "@/content/testimonials";
import { type Locale, localeMeta, t } from "@/i18n/locales";
import { site } from "@/lib/site";

const services = [
  { en: "Direct-to-wall UV printing", ms: "Cetakan UV terus ke dinding" },
  {
    en: "Home & feature wall murals",
    ms: "Mural dinding kediaman & feature wall",
  },
  { en: "Devotional wall art", ms: "Seni dinding keagamaan" },
  { en: "Business & branding walls", ms: "Dinding perniagaan & penjenamaan" },
  { en: "3D-effect wall art", ms: "Seni dinding kesan 3D" },
  { en: "Premium UV wall panel series", ms: "Siri panel dinding UV premium" },
  { en: "Acrylic printing", ms: "Cetakan akrilik" },
] as const;

/**
 * Schema.org data for search engines: the business (with its Google rating
 * and the reviews shown on the page), the website, this page and the
 * showreel. Built from the same content as the page.
 */
export function StructuredData({ locale }: { locale: Locale }) {
  const pageUrl = `${site.url}${localeMeta[locale].path === "/" ? "/" : localeMeta[locale].path}`;
  const businessId = `${site.url}/#business`;
  const v = about.video;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["LocalBusiness", "ProfessionalService"],
        "@id": businessId,
        name: site.name,
        alternateName: site.google.name,
        description: site.description[locale],
        slogan: site.tagline,
        url: site.url,
        logo: `${site.url}/images/brand/print-era-logo.png`,
        image: [
          `${site.url}/images/projects/golden-buddha.webp`,
          `${site.url}/images/projects/madinah.webp`,
          `${site.url}/images/projects/seven-horses-splash.webp`,
        ],
        telephone: `+${site.whatsapp.number}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Penang",
          addressRegion: "Pulau Pinang",
          addressCountry: "MY",
        },
        areaServed: [
          { "@type": "State", name: "Penang" },
          { "@type": "Country", name: "Malaysia" },
          { "@type": "Country", name: "Singapore" },
        ],
        hasMap: site.google.mapsUrl,
        sameAs: [
          site.social.instagram,
          site.social.tiktok,
          site.google.mapsUrl,
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: `+${site.whatsapp.number}`,
          contactType: "customer service",
          availableLanguage: ["English", "Malay"],
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: site.google.rating,
          bestRating: 5,
          reviewCount: site.google.reviewCount,
        },
        review: publishableTestimonials.map((r) => ({
          "@type": "Review",
          author: { "@type": "Person", name: r.name },
          reviewRating: {
            "@type": "Rating",
            ratingValue: r.rating,
            bestRating: 5,
          },
          reviewBody: r.quote,
          inLanguage: "en",
        })),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: t(
            {
              en: "Wall printing services",
              ms: "Perkhidmatan cetakan dinding",
            },
            locale,
          ),
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: t(s, locale) },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ["en", "ms"],
        publisher: { "@id": businessId },
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: site.title[locale],
        description: site.description[locale],
        inLanguage: localeMeta[locale].htmlLang,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": businessId },
        primaryImageOfPage: `${site.url}/images/projects/golden-buddha.webp`,
      },
      {
        "@type": "VideoObject",
        name: `${site.name}: ${t(v.title.lead, locale)} ${t(v.title.emphasis, locale)}`,
        description: t(v.label, locale),
        thumbnailUrl: `${site.url}${v.poster}`,
        contentUrl: `${site.url}${v.sources[1]?.src ?? v.sources[0]?.src ?? ""}`,
        uploadDate: v.uploadDate,
        duration: v.durationIso,
        publisher: { "@id": businessId },
        inLanguage: localeMeta[locale].htmlLang,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph).replace(/</g, "\\u003c"),
      }}
    />
  );
}
