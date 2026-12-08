import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";

import { EnquiryForm } from "@/components/enquiry-form";
import { PhotoSlideshow } from "@/components/photo-slideshow";
import { contactImages, contactSection as c } from "@/content/contact";
import { type Locale, t } from "@/i18n/locales";
import { ui as dict } from "@/i18n/ui";
import { site, whatsappLink } from "@/lib/site";

export function Contact({ locale }: { locale: Locale }) {
  const ui = dict[locale];
  const slides = contactImages.map((img) => ({
    src: img.src,
    alt: t(img.alt, locale),
    caption: t(img.caption, locale),
  }));
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="on-media relative isolate scroll-mt-24 overflow-hidden bg-gradient-hero py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/4 -right-1/5 size-[50vmax] animate-ambient-drift rounded-full bg-[radial-gradient(closest-side,var(--color-brand-purple),transparent)] opacity-40 blur-3xl" />
        <div className="absolute inset-0 bg-slate-950/20" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] items-start gap-14 px-4 sm:px-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:px-12">
        <div>
          <p className="glass-pill mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-brand-green"
            />
            {t(c.eyebrow, locale)}
          </p>
          <h2 id="contact-title" className="text-title font-semibold">
            {t(c.title[0], locale)}
            <br />
            <span className="text-gradient-on-dark">
              {t(c.title[1], locale)}
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-white/85 sm:text-lg">
            {t(c.intro, locale)}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={whatsappLink(t(c.whatsappGreeting, locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 self-start font-heading text-2xl font-semibold text-white sm:text-3xl"
            >
              <span className="grid size-11 place-items-center rounded-full bg-white/15 ring-1 ring-white/30">
                <MessageCircle className="size-5" aria-hidden="true" />
              </span>
              <span className="stat underline-offset-8 group-hover:underline">
                {site.whatsapp.display}
              </span>
              <ArrowUpRight
                className="size-6 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span className="sr-only">{ui.opensWhatsapp}</span>
            </a>
            <p className="inline-flex items-center gap-2 text-sm text-white/80">
              <MapPin className="size-4" aria-hidden="true" />
              {t(c.locationLine, locale)}
            </p>
          </div>

          {/* Finished jobs, sliding on their own */}
          <PhotoSlideshow
            slides={slides}
            label={t(c.slideshowLabel, locale)}
            className="mt-12 max-w-md"
          />
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-white/10 blur-2xl"
          />
          <div className="rounded-card-lg bg-white p-6 text-ink shadow-lifted ring-1 ring-white/60 sm:p-8">
            <h3 className="text-xl font-semibold">{t(c.formTitle, locale)}</h3>
            <p className="mt-1 mb-6 text-sm text-ink-muted">
              {t(c.formIntro, locale)}
            </p>
            <EnquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
}
