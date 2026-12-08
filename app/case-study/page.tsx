import { pageMetadata } from "@/app/site/seo";
import { CaseStudy } from "./case-study";

export const metadata = pageMetadata({
  title: "Case study",
  description: "How the Sameer CRM Figma library became a coded, documented React design system with a one-line install and a docs site built from it.",
  path: "/case-study",
});

export default function CaseStudyPage() {
  return <CaseStudy />;
}
