import type { ComponentType, ReactNode } from "react";
import { RiErrorWarningLine, RiLockLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Empty State (Figma 396:41). Why nothing is here + the next action.
 * Centred stack: optional 24px Icon/Secondary glyph · 12px · Label-1 Medium title (Text/Primary, the only
 * required part) + 4px + optional Body-2 description (one group) (Text/Secondary) · 12px · optional CTA (a md primary Button, Figma: Label-1 + 20px arrow).
 *
 *   <EmptyState icon={RiStackLine} title="No deals in this stage"
 *     description="Move a deal here from Qualified, or create one"
 *     action={<Button trailingIcon={RiArrowRightLine}>Create deal</Button>} />
 *
 * `variant` swaps the default icon and tone for the two non-empty cases that share this layout:
 *   error     → error-warning icon in Status/Error/Icon, role="alert" (pair with a Retry button)
 *   no-access → lock icon (pair with a Request access button)
 *
 *   <EmptyState variant="error" title="Couldn't load contacts"
 *     action={<Button variant="secondary" leadingIcon={RiRefreshLine} onPress={retry}>Retry</Button>} />
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export type EmptyStateVariant = "empty" | "error" | "no-access";

const variants: Record<EmptyStateVariant, { icon?: IconComponent; iconColor: string }> = {
  empty: { iconColor: "text-icon-secondary" },
  error: { icon: RiErrorWarningLine, iconColor: "text-status-error-icon" },
  "no-access": { icon: RiLockLine, iconColor: "text-icon-secondary" },
};

export interface EmptyStateProps {
  /** Sets the default icon and tone. Default "empty". */
  variant?: EmptyStateVariant;
  /** Overrides the variant's icon. */
  icon?: IconComponent;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ variant = "empty", icon, title, description, action, className }: EmptyStateProps) {
  const v = variants[variant];
  const Icon = icon ?? v.icon;
  return (
    <div role={variant === "error" ? "alert" : undefined} className={cx("flex flex-col items-center text-center", className)}>
      {Icon && <Icon aria-hidden className={cx("mb-3 size-6", v.iconColor)} />}
      <div className="flex flex-col items-center gap-1">
        <p className="text-label-1-medium text-text-primary">{title}</p>
        {description && <p className="text-body-2-regular text-text-secondary">{description}</p>}
      </div>
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
