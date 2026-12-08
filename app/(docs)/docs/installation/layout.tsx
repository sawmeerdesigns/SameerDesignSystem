import { pageMetadata } from "@/app/site/seo";
import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";


// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Installation",
  description: "Install the theme once, then any component with one shadcn CLI command: requirements, the @sameer registry in components.json, and what each install copies.",
  path: "/docs/installation",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Installation", href: "/docs/installation" }])} />
      {children}
    </>
  );
}
