import type { ReactNode } from "react";

/** One labelled part. `target` is a CSS selector run inside the example frame; the first match gets the numbered marker. */
export type AnatomyPart = { name: string; description: string; token?: string; target?: string };

/** Anatomy of one component: a static, representative example plus its numbered parts. Keyed by gallery section id. */
export type AnatomySpec = { example: ReactNode; parts: AnatomyPart[]; note?: string };

export type AnatomyRegistry = Record<string, AnatomySpec>;
