import { NAV, ALL_ITEMS } from "@/app/gallery/nav-data";

/** Docs pages that aren't components. */
/** Top-level site links: the landing header and the phone menu. */
export const SITE_LINKS = [
  { label: "Components", href: "/components" },
  { label: "Docs", href: "/docs/introduction" },
  { label: "Changelog", href: "/changelog" },
  { label: "Case study", href: "/case-study" },
];

export const GUIDES = [
  { id: "introduction", title: "Introduction", href: "/docs/introduction" },
  { id: "installation", title: "Installation", href: "/docs/installation" },
  { id: "changelog", title: "Changelog", href: "/changelog" },
] as const;

export const REPO = "https://github.com/sawmeerdesigns/SameerDesignSystem";
/**
 * The production address: install commands, registry URLs and metadata. Set NEXT_PUBLIC_SITE_URL to override it;
 * previews keep this value so commands copied from a preview still install from production.
 */
export const SITE = (process.env.NEXT_PUBLIC_SITE_URL || "https://designsystem.sameeracharya.com.np").replace(/\/$/, "");

/** Everything the sidebar and ⌘K search list: guides, then every component by group. */
export const SECTIONS = [
  { id: "getting-started", title: "Getting started", items: GUIDES.map((g) => ({ id: g.id, title: g.title, href: g.href })) },
  ...NAV.map((g) => ({ id: g.id, title: g.title, items: g.items.map((i) => ({ id: i.id, title: i.title, href: `/components/${i.id}` })) })),
];

export const COMPONENT_COUNT = ALL_ITEMS.filter((i) => i.group !== "foundations").length;
