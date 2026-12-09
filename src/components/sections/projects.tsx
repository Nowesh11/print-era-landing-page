import { ArrowUpRight, MessageCircle } from "lucide-react";

import { PictureRailGallery } from "@/components/picture-rail-gallery";
import { Button } from "@/components/ui/button";
import {
  galleryProjects,
  projectCategories,
  projectsSection,
} from "@/content/projects";
import { type Locale, t } from "@/i18n/locales";
import { ui as dict } from "@/i18n/ui";
import { whatsappLink } from "@/lib/site";

const copy = {
  eyebrow: { en: "Our work", ms: "Hasil kerja kami" },
  railLabel: {
    en: "Finished Print Era walls",
    ms: "Dinding siap hasil kerja Print Era",
  },
  caption: {
    en: "Hover or swipe along the rail to light a print, then tap it to open.",
    ms: "Gerakkan tetikus atau leret di sepanjang rel untuk menyerlahkan cetakan, kemudian ketik untuk membukanya.",
  },
  ask: { en: "Ask about this design", ms: "Tanya tentang rekaan ini" },
  start: { en: "Start my wall", ms: "Mulakan dinding saya" },
  more: { en: "See more on WhatsApp", ms: "Lihat lagi di WhatsApp" },
  moreMessage: {
    en: "Hi Print Era! I would like to see more of your past projects.",
    ms: "Hai Print Era! Saya ingin melihat lebih banyak projek yang pernah anda siapkan.",
  },
} as const;

export function Projects({ locale }: { locale: Locale }) {
  const ui = dict[locale];
  const labelFor = (id: string) => {
    const c = projectCategories.find((c) => c.id === id);
    return c ? t(c.label, locale) : "";
  };
  const items = galleryProjects.map((p) => {
    const title = t(p.title, locale);
    return {
      id: p.id,
      title,
      subtitle: [labelFor(p.category), t(p.space, locale), p.location]
        .filter(Boolean)
        .join(" · "),
      description: t(p.description, locale),
      image: p.image.src,
      alt: t(p.image.alt, locale),
      aspect: p.aspect,
      drop: p.drop,
      tag: p.tag ? t(p.tag, locale) : undefined,
      details: p.details.map((d) => t(d, locale)),
      wallImage: p.wallImage.src,
      wallAlt: t(p.wallImage.alt, locale),
      link: {
        href: whatsappLink(ui.hero.enquiry(title)),
        label: t(copy.ask, locale),
        external: true,
      },
    };
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="relative isolate scroll-mt-24 overflow-hidden bg-surface-muted py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-1/3 left-1/2 size-[60vmax] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--color-glow-lavender),transparent)] opacity-40 blur-3xl" />
        <div className="absolute -bottom-1/3 -left-1/4 size-[45vmax] rounded-full bg-[radial-gradient(closest-side,var(--color-brand-sky),transparent)] opacity-25 blur-3xl" />
      </div>

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <p className="glass-pill mx-auto mb-5 inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-wide text-ink">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-brand-green"
          />
          {t(copy.eyebrow, locale)}
        </p>
        <h2 id="projects-title" className="text-title font-semibold">
          {t(projectsSection.title, locale)}
        </h2>
        <p className="mx-auto mt-4 max-w-[60ch] text-base leading-relaxed sm:text-lg">
          {t(projectsSection.intro, locale)}
        </p>
        <ul className="mt-6 flex flex-wrap justify-center gap-2">
          {projectCategories.map((c) => (
            <li
              key={c.id}
              className="glass-pill px-3.5 py-1.5 text-xs font-semibold text-ink"
            >
              {t(c.label, locale)}
              {c.badge && (
                <span className="ml-1.5 rounded-full bg-brand-green/25 px-1.5 py-0.5 text-[10px] text-slate-900">
                  {t(c.badge, locale)}
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>

      <PictureRailGallery
        items={items}
        railLabel={t(copy.railLabel, locale)}
        caption={t(copy.caption, locale)}
        labels={ui.projects.rail}
        autoplay
        className="mx-auto mt-12 max-w-[96rem] px-2 sm:px-6"
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild size="lg">
              <a href="#contact">
                {t(copy.start, locale)} <ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a
                href={whatsappLink(t(copy.moreMessage, locale))}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle data-icon="inline-start" />
                {t(copy.more, locale)}
                <span className="sr-only">{ui.opensWhatsapp}</span>
              </a>
            </Button>
          </div>
        }
      />

      <p className="mx-auto mt-8 max-w-2xl px-4 text-center text-xs text-ink-muted">
        {t(projectsSection.disclaimer, locale)}
      </p>
    </section>
  );
}
