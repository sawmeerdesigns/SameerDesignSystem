import { DocsFrame } from "@/app/site/docs-shell";

/** Docs and component pages share one sidebar that stays mounted while you move between them. */
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsFrame>{children}</DocsFrame>;
}
