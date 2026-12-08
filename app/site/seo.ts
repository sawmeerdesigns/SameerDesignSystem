import type { Metadata } from "next";

export const SITE_NAME = "Sameer Design System";
export const SITE_DESCRIPTION =
  "A React design system for your interface: components, AI patterns and tokens, built from Figma with React Aria and Tailwind CSS.";

/**
 * Metadata for one page: title (the root layout adds " · Sameer Design System"), description, canonical URL and the
 * matching Open Graph and Twitter fields. Next merges metadata shallowly, so a page that sets `openGraph` replaces
 * the layout's whole object; building every page's metadata here keeps them complete. Paths are resolved against
 * `metadataBase` (the production origin), so canonicals are absolute on every host. Share images come from the
 * `opengraph-image` files, which take priority over this object.
 */
export function pageMetadata({ title, description, path, absolute }: { title: string; description: string; path: string; absolute?: boolean }): Metadata {
  const full = absolute ? title : `${title} · ${SITE_NAME}`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US", title: full, description, url: path },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
