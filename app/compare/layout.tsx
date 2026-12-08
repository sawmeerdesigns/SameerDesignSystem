import { pageMetadata } from "@/app/site/seo";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Before and after",
  description: "Screenshots of the components in their first Figma version beside the current coded version, in light and dark, grouped by category.",
  path: "/compare",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
