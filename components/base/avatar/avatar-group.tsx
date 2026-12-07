import { Avatar, type AvatarSize } from "@/components/base/avatar/avatar";
import { cx } from "@/utils/cx";

/**
 * Overlapping avatar stack with a "+N" overflow count (Figma: Table Cell Type=Avatars, 929:274).
 * Avatars overlap by 8px; the count is Body-3 Text/Secondary.
 */
export function AvatarGroup({
  people,
  max = 3,
  size = "sm",
  className,
}: {
  people: { name: string; src?: string }[];
  max?: number;
  size?: AvatarSize;
  className?: string;
}) {
  const shown = people.slice(0, max);
  const rest = people.length - shown.length;
  const label = people.map((p) => p.name).join(", ");

  return (
    <div role="img" aria-label={label} className={cx("flex items-center gap-1", className)}>
      <div className="flex items-center -space-x-2 rtl:space-x-reverse">
        {shown.map((p) => (
          <Avatar key={p.name} name={p.name} src={p.src} size={size} decorative />
        ))}
      </div>
      {rest > 0 && <span aria-hidden className="text-body-3-regular text-text-secondary tabular-nums">+{rest}</span>}
    </div>
  );
}
