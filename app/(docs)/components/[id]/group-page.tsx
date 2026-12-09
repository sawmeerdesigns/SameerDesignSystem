"use client";

import dynamic from "next/dynamic";

// Lazy per group (still server-rendered): a component page downloads only its own group's gallery, usage and anatomy.
const PAGES = {
  foundations: dynamic(() => import("./groups/foundations")),
  forms: dynamic(() => import("./groups/forms")),
  navigation: dynamic(() => import("./groups/navigation")),
  "overlays-feedback": dynamic(() => import("./groups/overlays-feedback")),
  "data-display": dynamic(() => import("./groups/data-display")),
  cards: dynamic(() => import("./groups/cards")),
  ai: dynamic(() => import("./groups/ai")),
  new: dynamic(() => import("./groups/new")),
};

export function GroupPage({ group, id }: { group: string; id: string }) {
  const Page = PAGES[group as keyof typeof PAGES];
  return <Page id={id} />;
}
