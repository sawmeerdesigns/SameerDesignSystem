import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";

/** Docs chrome brand: the mark plus "Sameer Design System", linking home. */
export function BrandLink({ className }: { className?: string }) {
  return (
    <a
      href="/"
      className={cx(
        "flex items-center gap-2 rounded-default text-label-1-medium whitespace-nowrap text-text-primary outline-none focus-visible:ring-2 focus-visible:ring-focus-ring",
        className,
      )}
    >
      <Logo />
      Sameer Design System
    </a>
  );
}
