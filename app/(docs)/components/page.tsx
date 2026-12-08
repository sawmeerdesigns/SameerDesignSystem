import type { Metadata } from "next";
import { ComponentsIndex } from "./components-index";

export const metadata: Metadata = { title: "Components · Sameer Design System" };

export default function Page() {
  return <ComponentsIndex />;
}
