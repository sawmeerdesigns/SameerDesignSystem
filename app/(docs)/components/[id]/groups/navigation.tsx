"use client";

import Gallery from "@/app/gallery/navigation";
import { USAGE } from "@/app/usage/navigation";
import { ANATOMY } from "@/app/anatomy/navigation";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
