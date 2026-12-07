import { SiteHeader } from "@/app/site/site-header";
import { AiShowcase } from "@/app/site/landing/ai-showcase";
import { DataSection } from "@/app/site/landing/data";
import { Faq } from "@/app/site/landing/faq";
import { FinalCta, SiteFooter } from "@/app/site/landing/footer";
import { Hero } from "@/app/site/landing/hero";
import { InstallSection } from "@/app/site/landing/install";

/** Landing page. Every component also has its own page at /components/[id]. */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <InstallSection />
        <AiShowcase />
        <DataSection />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
