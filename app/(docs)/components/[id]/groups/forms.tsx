"use client";

import Gallery from "@/app/gallery/forms";
import { USAGE } from "@/app/usage/forms";
import { ANATOMY } from "@/app/anatomy/forms";
import { ComponentView } from "../component-page";

export default function Page({ id }: { id: string }) {
  return <ComponentView id={id} Gallery={Gallery} usage={USAGE[id]} anatomy={ANATOMY[id]} />;
}
