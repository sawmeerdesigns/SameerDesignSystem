import { extendTailwindMerge } from "tailwind-merge";

/**
 * Text-style classes from styles/typography.css.
 *
 * IMPORTANT: every text-* utility we define via @utility in styles/typography.css (e.g. `text-body-2-regular`,
 * `text-heading-1-semibold`) must be listed here. Otherwise tailwind-merge — which
 * has no view of our Tailwind theme — treats them as text-color utilities and
 * silently drops them when they appear in the same className as a real color
 * (`text-text-primary`, `text-icon-secondary`, etc).
 *
 * If you add or rename a text style in typography.css, mirror the change here.
 */
const TEXT_FAMILIES = [
  "title-1",
  "title-2",
  "title-3",
  "heading-1",
  "heading-2",
  "heading-3",
  "heading-4",
  "body-1",
  "body-2",
  "body-3",
  "label-1",
  "label-2",
  "label-3",
  "caption-1",
  "caption-2",
  "code-1",
  "code-2",
] as const;

const TEXT_WEIGHTS = ["regular", "medium", "semibold", "bold", "extrabold"] as const;

const TEXT_STYLE_SUFFIXES = TEXT_FAMILIES.flatMap((family) =>
  TEXT_WEIGHTS.map((weight) => `${family}-${weight}`),
);

const SHADOWS = ["white", "brand", "success", "warning", "error", "info", "ai"].flatMap((family) =>
  [1, 2, 3, 4, 5].map((tier) => `${family}-${tier}`),
);

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["small", "default", "large"],
      shadow: SHADOWS,
    },
    classGroups: {
      "font-size": [{ text: TEXT_STYLE_SUFFIXES }],
    },
  },
});

/**
 * Merge Tailwind classes safely. Last-write-wins on conflicting utilities.
 */
export const cx = twMerge;

/**
 * Identity helper that gives the Tailwind IntelliSense extension a hook for
 * sorting classes inside style objects (the extension doesn't sort inside
 * plain object literals otherwise).
 */
export function sortCx<
  T extends Record<
    string,
    string | number | Record<string, string | number | Record<string, string | number>>
  >,
>(classes: T): T {
  return classes;
}
