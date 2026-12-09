import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";
import { pageMetadata } from "@/app/site/seo";
import { DocsShell } from "@/app/site/docs-shell";
import { CodeBlock } from "@/app/site/code-block";
import { A, C, H2, P } from "@/app/site/prose";
import { SITE } from "@/app/site/nav";

export const metadata = pageMetadata({
  title: "Installation",
  description: "Install the theme once, then any component with one shadcn CLI command: requirements, the @sameer registry in components.json, and what each install copies.",
  path: "/docs/installation",
});

const COMPONENTS_JSON = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": { "config": "", "css": "app/globals.css", "baseColor": "neutral", "cssVariables": true },
  "aliases": { "components": "@/components", "utils": "@/utils/cx", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" },
  "registries": { "@sameer": "${SITE}/r/{name}.json" }
}`;

const LAYOUT = `import { Manrope, Roboto_Mono } from "next/font/google";
import "@/styles/globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={\`\${manrope.variable} \${robotoMono.variable}\`}>
      <body className="bg-surface-primary font-sans text-text-primary">{children}</body>
    </html>
  );
}`;

export default function InstallationPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Installation", href: "/docs/installation" }])} />
      <DocsShell
        crumbs={[{ label: "Docs", href: "/docs/introduction" }, { label: "Installation" }]}
        toc={[
          { id: "requirements", label: "Requirements" },
          { id: "registry", label: "1. Add the registry" },
          { id: "theme", label: "2. Install the theme" },
          { id: "layout", label: "3. Fonts and globals" },
          { id: "components", label: "4. Add components" },
          { id: "dark", label: "Dark mode" },
        ]}
      >
        <div className="flex flex-col gap-6">
          <h1 className="text-title-2-semibold text-text-primary">Installation</h1>
          <P>Add the theme once, then any component with one command. The CLI copies the source into your project and installs what it needs.</P>

          <H2 id="requirements">Requirements</H2>
          <P>
            A React project with Tailwind CSS v4, Next.js in these examples. Your <C>tsconfig.json</C> should map <C>@/*</C> to the project root, because
            files land at the same paths as in this repository.
          </P>

          <H2 id="registry">1. Add the registry</H2>
          <P>
            Add a <C>components.json</C> at your project root, or add the <C>registries</C> entry to the one you have. It lets you write{" "}
            <C>@sameer/button</C> instead of the full URL.
          </P>
          <CodeBlock code={COMPONENTS_JSON} toolbar={<code className="text-caption-1-medium text-text-secondary">components.json</code>} />

          <H2 id="theme">2. Install the theme</H2>
          <CodeBlock code="npx shadcn@latest add @sameer/theme" />
          <P>
            This adds the tokens (<C>styles/theme.css</C>), the type scale (<C>styles/typography.css</C>), the Tailwind entry and base styles (
            <C>styles/globals.css</C>) and the <C>cx</C> helper. Every component depends on it, so the first component would bring it anyway.
          </P>

          <H2 id="layout">3. Fonts and globals</H2>
          <P>Import the globals in your root layout instead of your own, and load Manrope and Roboto Mono with the variables the tokens read.</P>
          <CodeBlock code={LAYOUT} toolbar={<code className="text-caption-1-medium text-text-secondary">app/layout.tsx</code>} />

          <H2 id="components">4. Add components</H2>
          <CodeBlock code={"npx shadcn@latest add @sameer/button\nnpx shadcn@latest add @sameer/data-table @sameer/select @sameer/pipeline-board"} />
          <P>
            Components they build on come along, and so do their npm packages. Without the registry entry, use the full URL:{" "}
            <C>npx shadcn@latest add {SITE}/r/button.json</C>. Each <A href="/components">component page</A> shows its own command.
          </P>

          <H2 id="dark">Dark mode</H2>
          <P>
            Add the <C>dark</C> class to <C>&lt;html&gt;</C>. Every semantic token has a dark value, so components need no changes.
          </P>
        </div>
      </DocsShell>
    </>
  );
}
