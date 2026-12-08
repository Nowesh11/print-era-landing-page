import { Layers, MessageCircle, Sparkles } from "lucide-react";
import Image from "next/image";

import { FaqChat } from "@/components/faq-chat";
import { Button } from "@/components/ui/button";
import { faqSection as f, faqs } from "@/content/faqs";
import { type Locale, t } from "@/i18n/locales";
import { ui as dict } from "@/i18n/ui";
import { site, whatsappLink } from "@/lib/site";

const stickers: Record<
  number,
  { icon: React.ReactNode; side: "left" | "right" }
> = {
  1: { icon: <Sparkles />, side: "right" },
  4: { icon: <Layers />, side: "left" },
};

export function Faq({ locale }: { locale: Locale }) {
  const ui = dict[locale];
  const items = faqs.map((q, i) => ({
    id: `faq-${i + 1}`,
    question: t(q.q, locale),
    answer: t(q.a, locale),
    sticker: stickers[i],
  }));
  /** FAQPage structured data, built from the same content as the page. */
  const jsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: locale,
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.answer },
    })),
  }).replace(/</g, "\\u003c");
  const ask = whatsappLink(t(f.askMessage, locale));
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface-muted py-20 sm:py-28"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute top-1/4 -left-1/4 size-[46vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-50 blur-3xl" />
        <div className="absolute -right-1/5 -bottom-1/4 size-[42vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="mb-4 text-xs font-semibold tracking-[0.18em] text-brand-indigo uppercase">
            {t(f.eyebrow, locale)}
          </p>
          <h2 id="faq-title" className="text-title font-semibold">
            {t(f.title[0], locale)}
            <br />
            <span className="text-gradient-brand">{t(f.title[1], locale)}</span>
          </h2>
          <p className="mt-4 max-w-md text-base sm:text-lg">
            {t(f.intro, locale)}
          </p>
          <Button asChild size="lg" className="mt-8">
            <a href={ask} target="_blank" rel="noopener noreferrer">
              <MessageCircle data-icon="inline-start" />
              {t(f.ask, locale)}
              <span className="sr-only">{ui.opensWhatsapp}</span>
            </a>
          </Button>
        </div>

        {/* Chat window */}
        <div className="glass-strong overflow-hidden p-0">
          <div className="flex items-center gap-3 border-b border-line/70 px-5 py-4 sm:px-6">
            <span className="relative">
              <span className="grid size-10 place-items-center rounded-full bg-white shadow-soft ring-1 ring-line">
                <Image
                  src="/images/brand/print-era-mark.png"
                  alt=""
                  width={309}
                  height={512}
                  className="h-6 w-auto"
                />
              </span>
            </span>
            <div>
              <p className="font-heading text-base font-semibold text-ink">
                {site.name}
              </p>
              <p className="text-xs text-ink-muted">
                {t(f.chatSubtitle, locale)}
              </p>
            </div>
          </div>

          <div className="px-4 py-6 sm:px-6">
            <FaqChat items={items} defaultOpen="faq-1" />
          </div>

          <div className="flex flex-col items-start gap-3 border-t border-line/70 bg-white/50 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p className="text-sm text-ink-body">{t(f.notFound, locale)}</p>
            <a
              href={ask}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-indigo underline-offset-4 hover:underline"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t(f.message, locale)}
              <span className="sr-only">{ui.opensWhatsapp}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
