import { NAV } from "@/app/gallery/nav-data";
import { componentMeta } from "@/app/site/component-meta";
import { GUIDES, REPO, SITE } from "@/app/site/nav";
import { SITE_DESCRIPTION, SITE_NAME } from "@/app/site/seo";

const DOCS = [
  { title: "Introduction", href: "/docs/introduction", text: "What the system is, why to use it and what it is built on." },
  { title: "Installation", href: "/docs/installation", text: "Add the theme once, then any component with one shadcn CLI command." },
  { title: "Changelog", href: "/changelog", text: "Every change, newest first." },
  { title: "Case study", href: "/case-study", text: "How the Figma library became a coded, documented React design system." },
];
// Keep DOCS in step with the guides in the sidebar.
if (GUIDES.some((g) => !DOCS.some((d) => d.href === g.href))) throw new Error("llms.txt: a guide is missing from DOCS");

/** llms.txt (https://llmstxt.org): what the site is, then every page as a link with its one-line description. */
export function llmsTxt() {
  const lines = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `Components are copied into your project as source with the shadcn CLI: \`npx shadcn@latest add ${SITE}/r/<name>.json\` (install \`${SITE}/r/theme.json\` once first). Source code: ${REPO}`,
    "",
    "## Docs",
    "",
    ...DOCS.map((d) => `- [${d.title}](${SITE}${d.href}): ${d.text}`),
  ];
  for (const group of NAV) {
    lines.push("", `## ${group.title}`, "");
    for (const { id } of group.items) {
      const meta = componentMeta(id)!;
      lines.push(`- [${meta.title}](${SITE}/components/${id}): ${meta.description}`);
    }
  }
  return lines.join("\n") + "\n";
}
