import { TornPosterFooter } from "@/components/torn-poster-footer";
import { footer } from "@/content/footer";
import { site, whatsappLink } from "@/lib/site";

export function Footer() {
  const chatHref = whatsappLink(
    `${footer.quickMessage.greeting} I have a question.`,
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
        alt: `${site.name}, back to top`,
      }}
      socials={[
        { icon: "ig", label: "Instagram", href: site.social.instagram },
        { icon: "tiktok", label: "TikTok", href: site.social.tiktok },
        { icon: "whatsapp", label: "WhatsApp", href: whatsappLink() },
      ]}
      phone={{ display: site.whatsapp.display, copy: site.whatsapp.display }}
      quickMessage={footer.quickMessage}
      statusLine={footer.statusLine}
      statusHref="#contact"
      clock={footer.clock}
      columns={footer.columns.map((c) => ({
        ...c,
        cta: c.cta.href ? c.cta : { label: c.cta.label, href: chatHref },
      }))}
      chat={{ label: "chat with us", href: chatHref }}
      sideLinks={footer.sideLinks}
      copyright={footer.copyright}
      credit={footer.credit}
      handle={{ label: site.social.handle, href: site.social.instagram }}
    />
  );
}
