import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactNode } from "react";
import { DocsShell } from "@/app/site/docs-shell";
import { pageMetadata } from "@/app/site/seo";
import { breadcrumbLd, JsonLd } from "@/app/site/structured-data";


export const metadata = pageMetadata({
  title: "Changelog",
  description: "Every change to the Sameer Design System, newest first: what changed in the code and in Figma, and why.",
  path: "/changelog",
});

/** Inline Markdown the changelog uses: `code`, **bold** and [links](url). */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    if (part.startsWith("`")) return <code key={i} className="rounded-small bg-surface-secondary px-1 font-mono text-[0.875em] text-text-primary">{part.slice(1, -1)}</code>;
    if (part.startsWith("**")) return <strong key={i} className="font-semibold text-text-primary">{part.slice(2, -2)}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} className="text-text-link underline-offset-2 hover:underline">{link[1]}</a>;
    return part;
  });
}

type Bullet = { text: string; kids: Bullet[] };

/**
 * ponytail: a small renderer for the subset of Markdown CHANGELOG.md uses (## / ### headings, nested "- " bullets,
 * paragraphs, inline code, bold, links). Swap in a Markdown library if the file starts using tables or images.
 */
function render(md: string) {
  const out: ReactNode[] = [];
  let list: Bullet[] | null = null;
  const flush = () => {
    if (!list) return;
    const ul = (items: Bullet[], depth: number): ReactNode => (
      <ul className={depth ? "mt-1.5 flex list-[circle] flex-col gap-1.5 ps-5" : "flex list-disc flex-col gap-2 ps-5"}>
        {items.map((b, i) => (
          <li key={i}>
            {inline(b.text)}
            {b.kids.length > 0 && ul(b.kids, depth + 1)}
          </li>
        ))}
      </ul>
    );
    out.push(<div key={out.length} className="text-body-2-regular text-text-secondary marker:text-text-tertiary">{ul(list, 0)}</div>);
    list = null;
  };
  for (const line of md.split("\n")) {
    const bullet = line.match(/^( *)- (.*)$/);
    if (bullet) {
      list ??= [];
      let level: Bullet[] = list;
      for (let d = 0; d < Math.floor(bullet[1].length / 2) && level.length; d++) level = level[level.length - 1].kids;
      level.push({ text: bullet[2], kids: [] });
      continue;
    }
    if (list && /^ {2,}\S/.test(line)) {
      // Continuation of the previous bullet.
      let last = list[list.length - 1];
      while (last.kids.length) last = last.kids[last.kids.length - 1];
      last.text += " " + line.trim();
      continue;
    }
    flush();
    if (!line.trim() || line.startsWith("# ")) continue;
    if (line.startsWith("## ")) out.push(<h2 key={out.length} className="mt-8 border-t border-border-subtle pt-8 text-heading-3-semibold text-text-primary first:mt-0 first:border-0 first:pt-0">{inline(line.slice(3))}</h2>);
    else if (line.startsWith("### ")) out.push(<h3 key={out.length} className="text-label-1-medium text-text-primary">{inline(line.slice(4))}</h3>);
    else out.push(<p key={out.length} className="text-body-2-regular text-text-secondary">{inline(line)}</p>);
  }
  flush();
  return out;
}

export default function ChangelogPage() {
  const md = readFileSync(path.join(process.cwd(), "CHANGELOG.md"), "utf8");
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Docs", href: "/docs/introduction" }, { label: "Changelog", href: "/changelog" }])} />
      <DocsShell crumbs={[{ label: "Docs", href: "/docs/introduction" }, { label: "Changelog" }]}>
        <h1 className="text-title-2-semibold text-text-primary">Changelog</h1>
        <div className="mt-8 flex flex-col gap-4">{render(md)}</div>
      </DocsShell>
    </>
  );
}
