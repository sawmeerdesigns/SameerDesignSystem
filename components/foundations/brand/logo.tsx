import { cx } from "@/utils/cx";

export interface LogoProps {
  /** Initials = compact "SC" badge for tight / icon-only spaces. Wordmark = badge + product name. */
  type?: "initials" | "wordmark";
  className?: string;
}

/** Sameer CRM brand mark (Figma: Logo, 1663:12). */
export function Logo({ type = "initials", className }: LogoProps) {
  const mark = (
    <span
      aria-hidden={type === "wordmark" || undefined}
      className="flex size-7 shrink-0 items-center justify-center rounded-small bg-action-primary text-label-2-semibold text-text-button-primary"
    >
      SC
    </span>
  );

  if (type === "initials") {
    return (
      <span role="img" aria-label="Sameer CRM" className={cx("inline-flex", className)}>
        {mark}
      </span>
    );
  }

  return (
    <span className={cx("inline-flex items-center gap-1", className)}>
      {mark}
      <span className="text-heading-4-semibold whitespace-nowrap text-text-primary">Sameer CRM</span>
    </span>
  );
}
