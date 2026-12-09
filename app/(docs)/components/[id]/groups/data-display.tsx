"use client";

import Gallery from "@/app/gallery/data-display";
import { USAGE } from "@/app/usage/data-display";
import { ANATOMY } from "@/app/anatomy/data-display";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
