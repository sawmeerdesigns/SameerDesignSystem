import { REPO, SITE } from "@/app/site/nav";
import { SITE_DESCRIPTION, SITE_NAME } from "@/app/site/seo";

/**
 * schema.org JSON-LD. Every value here is something the page also shows: the site name and description, the visible
 * breadcrumb trail, the FAQ text, the component's name and description. No author, licence or ratings until the site
 * states them (see reports/decisions-log.md).
 */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const url = (path: string) => SITE + (path === "/" ? "" : path);

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE,
  inLanguage: "en-US",
});

export const faqLd = (faq: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
});

/** The trail as shown above the page title; the last crumb is the page itself. */
export const breadcrumbLd = (crumbs: { label: string; href: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: url(c.href) })),
});

export const sourceCodeLd = ({ name, description, path }: { name: string; description: string; path: string }) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name,
  description,
  url: url(path),
  codeRepository: REPO,
  programmingLanguage: ["TypeScript", "React"],
  runtimePlatform: "React 19, Tailwind CSS v4",
  isPartOf: { "@id": `${SITE}/#website` },
});
