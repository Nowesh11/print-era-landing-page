import { Footer } from "@/components/layout/footer";
import { SiteHeader } from "@/components/layout/site-header";
import { About } from "@/components/sections/about";
import { Faq } from "@/components/sections/faq";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Projects } from "@/components/sections/projects";
import { Reviews } from "@/components/sections/reviews";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Reviews />
        <Projects />
        <HowItWorks />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
