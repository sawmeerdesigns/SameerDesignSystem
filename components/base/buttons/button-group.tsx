import type { HTMLAttributes } from "react";
import { cx } from "@/utils/cx";

/**
 * Figma: Buttons → Button Group (104:32). Two or three related actions side by side;
 * give the expected choice the most weight. More than three → use a menu.
 */
export function ButtonGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div role="group" {...props} className={cx("inline-flex flex-wrap items-center gap-2", className)} />;
}
