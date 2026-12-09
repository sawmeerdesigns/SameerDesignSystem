"use client";

import Gallery from "@/app/gallery/foundations";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} />;
}
