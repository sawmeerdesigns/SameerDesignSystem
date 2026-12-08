import { ogImage, OG_SIZE } from "@/app/site/og/og";
import { SITE_DESCRIPTION, SITE_NAME } from "@/app/site/seo";

export const alt = `${SITE_NAME}: React components, AI patterns and tokens`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Default share image for every page that has none of its own. */
export default function Image() {
  return ogImage({ title: "The design system for your interface", description: SITE_DESCRIPTION });
}
