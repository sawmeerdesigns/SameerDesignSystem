import { ALL_ITEMS } from "@/app/gallery/nav-data";
import { componentMeta } from "@/app/site/component-meta";
import { ogImage, OG_SIZE } from "@/app/site/og/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Component page of the Sameer Design System";

export function generateStaticParams() {
  return ALL_ITEMS.map(({ id }) => ({ id }));
}

/** One share image per component page: its category, name and description. */
export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const meta = componentMeta((await params).id);
  return ogImage({ eyebrow: meta?.group, title: meta?.title ?? "Component", description: meta?.description });
}
