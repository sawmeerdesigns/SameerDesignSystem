"use client";

import Gallery from "@/app/gallery/ai";
import { USAGE } from "@/app/usage/ai";
import { ANATOMY } from "@/app/anatomy/ai";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
