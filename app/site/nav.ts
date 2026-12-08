import { NAV, ALL_ITEMS } from "@/app/gallery/groups";

/** Docs pages that aren't components. */
export const GUIDES = [
  { id: "introduction", title: "Introduction", href: "/docs/introduction" },
  { id: "installation", title: "Installation", href: "/docs/installation" },
  { id: "changelog", title: "Changelog", href: "/changelog" },
] as const;

export const REPO = "https://github.com/sawmeerdesigns/SameerDesignSystem";
export const SITE = "https://ds-psi-six.vercel.app";

/** Everything the sidebar and ⌘K search list: guides, then every component by group. */
export const SECTIONS = [
  { id: "getting-started", title: "Getting started", items: GUIDES.map((g) => ({ id: g.id, title: g.title, href: g.href })) },
  ...NAV.map((g) => ({ id: g.id, title: g.title, items: g.items.map((i) => ({ id: i.id, title: i.title, href: `/components/${i.id}` })) })),
];

export const COMPONENT_COUNT = ALL_ITEMS.filter((i) => i.group !== "foundations").length;
