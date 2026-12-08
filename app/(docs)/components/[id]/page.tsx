import { notFound } from "next/navigation";
import { ALL_ITEMS } from "@/app/gallery/groups";
import { componentMeta } from "@/app/site/component-meta";
import { pageMetadata } from "@/app/site/seo";
import { ComponentPage } from "./component-page";

export function generateStaticParams() {
  return ALL_ITEMS.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const meta = componentMeta(id);
  if (!meta) return {};
  // "Button component" matches how people search; foundations and state or image galleries read better without it.
  const plain = meta.group === "Foundations" || /\b(states|images)$/i.test(meta.title);
  return pageMetadata({ title: plain ? meta.title : `${meta.title} component`, description: meta.description, path: `/components/${id}` });
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ALL_ITEMS.some((i) => i.id === id)) notFound();
  return <ComponentPage id={id} />;
}
