import { pageMetadata } from "@/app/site/seo";

// The page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: "Shadow scale comparison",
  description: "The elevation scale side by side: the original Figma shadows, the earlier generated version and the shipped Radix Themes values, on real components.",
  path: "/shadows",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
