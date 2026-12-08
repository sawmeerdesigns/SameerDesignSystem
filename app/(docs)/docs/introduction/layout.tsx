import { pageMetadata } from "@/app/site/seo";
import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";

import { COMPONENT_COUNT } from "@/app/site/nav";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Introduction",
  description: `What the Sameer Design System is: ${COMPONENT_COUNT} React components, 31 for AI, copied into your project as source and styled by shared tokens. Why to use it and what it is built on.`,
  path: "/docs/introduction",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Introduction", href: "/docs/introduction" }])} />
      {children}
    </>
  );
}
