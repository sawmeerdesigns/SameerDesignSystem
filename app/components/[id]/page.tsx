import { notFound } from "next/navigation";
import { ALL_ITEMS } from "@/app/gallery/groups";
import { ComponentPage } from "./component-page";

export function generateStaticParams() {
  return ALL_ITEMS.map(({ id }) => ({ id }));
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!ALL_ITEMS.some((i) => i.id === id)) notFound();
  return <ComponentPage id={id} />;
}
