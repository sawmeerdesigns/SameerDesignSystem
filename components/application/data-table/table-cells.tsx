"use client";

import { Link } from "react-aria-components";
import { Avatar } from "@/components/base/avatar/avatar";
import { AvatarGroup } from "@/components/base/avatar/avatar-group";
import type { IconComponent } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";

/**
 * Figma: Table Cell (Data Table) (929:379) content types. The cell shell (60px row, px 8, gap 4, state
 * colours) lives in DataTable; these render what goes inside. Status → use Badge; Text Field / Dropdown →
 * use the form components directly.
 */

/** Type=Default: Body-2 Text/Primary. Pass `numeric` for money/counts (tabular figures). */
export function CellText({ children, numeric }: { children: string; numeric?: boolean }) {
  return <span className={cx("text-body-2-regular whitespace-nowrap text-text-primary", numeric && "tabular-nums")}>{children}</span>;
}

/** Type=Primary (the Key column): 24px avatar + Label-2 title over Body-3 secondary sub-line. */
export function CellPrimary({ title, subtitle, avatarSrc }: { title: string; subtitle?: string; avatarSrc?: string }) {
  return (
    <div className="flex min-w-0 items-center gap-1">
      <Avatar name={title} src={avatarSrc} size="sm" decorative />
      <div className="flex min-w-0 flex-col whitespace-nowrap">
        <span className="truncate text-label-2-medium text-text-primary">{title}</span>
        {subtitle && <span className="truncate text-body-3-regular text-text-secondary tabular-nums">{subtitle}</span>}
      </div>
    </div>
  );
}

/** Type=Link: Body-2 Text/Primary with a Border/Default underline that darkens on hover (Figma: Status/Info/Text). */
export function CellLink({ href, children }: { href: string; children: string }) {
  return (
    <Link
      href={href}
      className="rounded-sm text-body-2-regular whitespace-nowrap text-text-primary underline decoration-border-default underline-offset-2 outline-none transition-colors duration-120 ease-standard data-hovered:decoration-text-primary data-focus-visible:ring-2 data-focus-visible:ring-focus-ring motion-reduce:transition-none"
    >
      {children}
    </Link>
  );
}

/** Type=Avatars: overlapping 24px stack + "+N". */
export function CellAvatars({ people, max = 3 }: { people: { name: string; src?: string }[]; max?: number }) {
  return <AvatarGroup people={people} max={max} size="sm" />;
}

export interface CellAction {
  icon: IconComponent;
  label: string;
  onPress?: () => void;
}

/** Type=Actions: row of 24px ghost Icon Buttons (edit / delete / share in Figma). */
export function CellActions({ actions, rowLabel }: { actions: CellAction[]; rowLabel: string }) {
  return (
    <div className="flex items-center gap-1">
      {actions.map((a) => (
        <IconButton key={a.label} icon={a.icon} label={`${a.label} ${rowLabel}`} size="sm" variant="ghost" onPress={a.onPress} />
      ))}
    </div>
  );
}
