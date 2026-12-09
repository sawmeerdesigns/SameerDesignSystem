import { notFound } from "next/navigation";
import { ALL_ITEMS } from "@/app/gallery/nav-data";
import { componentMeta } from "@/app/site/component-meta";
import { pageMetadata } from "@/app/site/seo";
import { breadcrumbLd, JsonLd, sourceCodeLd } from "@/app/site/structured-data";
import { GroupPage } from "./group-page";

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
  const item = ALL_ITEMS.find((i) => i.id === id);
  if (!item) notFound();
  const meta = componentMeta(id)!;
  const path = `/components/${id}`;
  return (
    <>
      <JsonLd data={breadcrumbLd([{ label: "Components", href: "/components" }, { label: item.groupTitle, href: `/components#${item.group}` }, { label: item.title, href: path }])} />
      <JsonLd data={sourceCodeLd({ name: meta.title, description: meta.description, path })} />
      <GroupPage group={item.group} id={id} />
    </>
  );
}
