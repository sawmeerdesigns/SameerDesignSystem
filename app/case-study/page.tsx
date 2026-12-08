import type { Metadata } from "next";
import { CaseStudy } from "./case-study";

export const metadata: Metadata = {
  title: "Case study · Sameer Design System",
  description: "How the Sameer CRM Figma library became a coded, documented React design system with a one-line install and a docs site built from it.",
};

export default function CaseStudyPage() {
  return <CaseStudy />;
}
