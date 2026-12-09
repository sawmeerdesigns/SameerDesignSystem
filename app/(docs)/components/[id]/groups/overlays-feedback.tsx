"use client";

import Gallery from "@/app/gallery/overlays-feedback";
import { USAGE } from "@/app/usage/overlays-feedback";
import { ANATOMY } from "@/app/anatomy/overlays-feedback";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
