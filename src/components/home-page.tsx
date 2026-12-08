import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Intro } from "@/components/sections/intro";
import { Materials } from "@/components/sections/materials";
import { Projects } from "@/components/sections/projects";
import { Reviews } from "@/components/sections/reviews";
import { StructuredData } from "@/components/structured-data";
import type { Locale } from "@/i18n/locales";

/** The one-page site. Section order follows the client's arrangement (website2.pdf page 12). */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <StructuredData locale={locale} />
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero locale={locale} />
        <Intro locale={locale} />
        <Highlights locale={locale} />
        <About locale={locale} />
        <Materials locale={locale} />
        <Reviews locale={locale} />
        <Projects locale={locale} />
        <HowItWorks locale={locale} />
        <Contact locale={locale} />
        <Faq locale={locale} />
      </main>
      <Footer locale={locale} />
      <WhatsappFab />
    </>
  );
}
