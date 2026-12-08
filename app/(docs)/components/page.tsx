import { COMPONENT_COUNT } from "@/app/site/nav";
import { pageMetadata } from "@/app/site/seo";
import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";

import { ComponentsIndex } from "./components-index";

export const metadata = pageMetadata({
  title: "Components",
  description: `All ${COMPONENT_COUNT} React components with live previews, usage screens, anatomy and a one-line install: forms, navigation, overlays, data display, cards, CRM screens and AI.`,
  path: "/components",
});

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Components", href: "/components" }])} />
      <ComponentsIndex />
    </>
  );
}
