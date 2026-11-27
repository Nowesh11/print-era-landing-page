import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsappFab } from "@/components/layout/whatsapp-fab";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { Highlights } from "@/components/sections/highlights";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Materials } from "@/components/sections/materials";
import { Projects } from "@/components/sections/projects";
import { Reviews } from "@/components/sections/reviews";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <Highlights />
        <About />
        <Reviews />
        <Projects />
        <Materials />
        <HowItWorks />
        <Contact />
        <Faq />
      </main>
      <Footer />
      <WhatsappFab />
    </>
  );
}
