import { TornPosterFooter } from "@/components/torn-poster-footer";
import { footer } from "@/content/footer";
import { type Locale, t } from "@/i18n/locales";
import { site, whatsappLink } from "@/lib/site";

export function Footer({ locale }: { locale: Locale }) {
  const greeting = t(footer.quickMessage.greeting, locale);
  const chatHref = whatsappLink(
    `${greeting} ${t(footer.quickMessage.question, locale)}`,
  );
  return (
    <TornPosterFooter
      wordmark={footer.wordmark}
      tagline={site.tagline}
      brandName={site.name}
      logo={{
        src: "/images/brand/print-era-logo.png",
        width: 1200,
        height: 514,
        alt: site.name,
      }}
      socials={[
        { icon: "ig", label: "Instagram", href: site.social.instagram },
        { icon: "tiktok", label: "TikTok", href: site.social.tiktok },
        { icon: "whatsapp", label: "WhatsApp", href: whatsappLink() },
      ]}
      phone={{ display: site.whatsapp.display, copy: site.whatsapp.display }}
      quickMessage={{
        label: t(footer.quickMessage.label, locale),
        placeholder: t(footer.quickMessage.placeholder, locale),
        greeting,
      }}
      statusLine={t(footer.statusLine, locale)}
      statusHref="#contact"
      columns={footer.columns.map((c) => ({
        title: t(c.title, locale),
        links: c.links.map((l) => ({
          label: t(l.label, locale),
          href: l.href,
        })),
        cta: {
          label: t(c.cta.label, locale),
          href: c.cta.href || chatHref,
        },
      }))}
      chat={{ label: t(footer.chat, locale), href: chatHref }}
      sideLinks={footer.sideLinks.map((l) => ({
        icon: l.icon,
        label: t(l.label, locale),
        href: l.href,
      }))}
      copyright={t(footer.copyright, locale)}
      credit={t(footer.credit, locale)}
      handle={{ label: site.social.handle, href: site.social.instagram }}
    />
  );
}
