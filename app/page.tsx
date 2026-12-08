import { SiteHeader } from "@/app/site/site-header";
import { pageMetadata, SITE_DESCRIPTION } from "@/app/site/seo";
import { faqLd, JsonLd, websiteLd } from "@/app/site/structured-data";
import { FAQ } from "@/app/site/landing/faq-data";
import { AiShowcase } from "@/app/site/landing/ai-showcase";
import { Announcement } from "@/app/site/landing/announcement";
import { ChartsSection } from "@/app/site/landing/charts";
import { Faq } from "@/app/site/landing/faq";
import { FinalCta, SiteFooter } from "@/app/site/landing/footer";
import { Hero } from "@/app/site/landing/hero";
import { InstallSection } from "@/app/site/landing/install";
import { ScreensSection } from "@/app/site/landing/screens";
import { Spotlight } from "@/app/site/landing/spotlight";

/** Landing page, laid out like boardui.com. Every component also has its own page at /components/[id]. */
export const metadata = pageMetadata({
  title: "Sameer Design System: React components and AI patterns",
  absolute: true,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <>
      <JsonLd data={websiteLd()} />
      <JsonLd data={faqLd(FAQ)} />
      <Announcement />
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <Hero />
        <InstallSection />
        <AiShowcase />
        <Spotlight />
        <ScreensSection />
        <ChartsSection />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
