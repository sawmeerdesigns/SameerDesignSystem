import type { ReactNode } from "react";

/** A realistic CRM screen that uses the component in context, plus when to reach for it and when not to. */
export type UsageSpec = { screen: ReactNode; caption: string; use: string[]; avoid: string[] };
export type UsageRegistry = Record<string, UsageSpec>;
