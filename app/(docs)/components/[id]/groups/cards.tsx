"use client";

import Gallery from "@/app/gallery/cards";
import { USAGE } from "@/app/usage/cards";
import { ANATOMY } from "@/app/anatomy/cards";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
