import type { MetadataRoute } from "next";
import { SECTIONS, SITE } from "@/app/site/nav";

// Every indexable page: home, the component index, then each docs and component page from the sidebar.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/components", "/case-study", "/compare", "/shadows", ...SECTIONS.flatMap((s) => s.items.map((i) => i.href))];
  return [...new Set(paths)].map((p) => ({ url: SITE + (p === "/" ? "" : p) }));
}
