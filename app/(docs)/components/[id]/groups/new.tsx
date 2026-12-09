"use client";

import Gallery from "@/app/gallery/new";
import { USAGE } from "@/app/usage/new";
import { ANATOMY } from "@/app/anatomy/new";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
