import type { ComponentType, ReactNode } from "react";
import { cx } from "@/utils/cx";

/**
 * Empty State (Figma 396:41). Why nothing is here + the next action. Not for errors or loading.
 * Centred stack, 12px gap: optional 24px Icon/Secondary glyph, Body-1 title (Text/Primary, the only
 * required part), optional Body-2 description (Text/Secondary), optional CTA (a md primary Button, Figma: Label-1 + 20px arrow).
 *
 *   <EmptyState icon={RiStackLine} title="No deals in this stage"
 *     description="Move a deal here from Qualified, or create one"
 *     action={<Button trailingIcon={RiArrowRightLine}>Create deal</Button>} />
 */

export interface EmptyStateProps {
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx("flex flex-col items-center gap-3 text-center", className)}>
      {Icon && <Icon aria-hidden className="size-6 text-icon-secondary" />}
      <p className="text-body-1-regular text-text-primary">{title}</p>
      {description && <p className="text-body-2-regular text-text-secondary">{description}</p>}
      {action}
    </div>
  );
}
