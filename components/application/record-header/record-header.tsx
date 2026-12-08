import type { ReactNode } from "react";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { cx } from "@/utils/cx";

/**
 * Record header for a deal or contact: logo or avatar, name, owner, stage badge, value,
 * a row of key fields (label / value) and primary + secondary actions.
 * Responds to its own width (container query): actions stack under the title and fields go
 * from 2 columns to one row on wide containers. Field values may be any node, e.g. an InlineEdit.
 * Fields: label (Label-3, Text/Tertiary) 2px above value (Label-2, Text/Primary); field groups 24px apart.
 * `isLoading` swaps the content for header-shaped skeletons (aria-busy); `name`/`owner` are then ignored.
 */

export interface RecordHeaderProps {
  /** Level of the title element. Keep 1 when this is the page's title; use 2 or 3 when the header sits inside another page. */
  headingLevel?: 1 | 2 | 3;
  name: string;
  /** Line under the name, e.g. the company of a contact or the account of a deal. */
  subtitle?: ReactNode;
  avatarSrc?: string;
  owner: string;
  ownerAvatar?: string;
  stage?: { label: string; color?: BadgeColor };
  /** Shown as a figure, e.g. "$48,000". */
  value?: string;
  fields?: { label: string; value: ReactNode }[];
  /** Buttons, secondary first and primary last. */
  actions?: ReactNode;
  isLoading?: boolean;
  className?: string;
}

export function RecordHeader({ name, subtitle, avatarSrc, owner, ownerAvatar, stage, value, fields, actions, isLoading, headingLevel = 1, className }: RecordHeaderProps) {
  const H = `h${headingLevel}` as const;
  if (isLoading) {
    return (
      <header aria-busy="true" className={cx("flex flex-col gap-5 rounded-large border border-border-subtle bg-surface-primary p-5", className)}>
        <span role="status" className="sr-only">
          Loading record
        </span>
        <div className="flex items-start gap-4">
          <SkeletonBlock className="size-12 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <SkeletonBlock className="h-6 w-48" />
            <SkeletonBlock className="h-3 w-32" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6 border-t border-border-subtle pt-4 sm:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-1">
              <SkeletonBlock className="h-3 w-16" />
              <SkeletonBlock className="w-24" />
            </div>
          ))}
        </div>
      </header>
    );
  }
  return (
    <header className={cx("@container flex flex-col gap-5 rounded-large border border-border-subtle bg-surface-primary p-5", className)}>
      <div className="flex flex-col gap-4 @2xl:flex-row @2xl:items-start @2xl:justify-between">
        <div className="flex min-w-0 items-start gap-4">
          <Avatar name={name} src={avatarSrc} size="xl" decorative />
          <div className="flex min-w-0 flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <H className="text-heading-2-semibold text-text-primary">{name}</H>
              {stage && (
                <Badge size="sm" color={stage.color} dot>
                  {stage.label}
                </Badge>
              )}
            </div>
            {subtitle && <p className="text-body-2-regular text-text-secondary">{subtitle}</p>}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-body-3-regular text-text-secondary">
              <span className="flex items-center gap-1.5">
                <Avatar name={owner} src={ownerAvatar} size="xs" decorative />
                Owner <span className="text-text-primary">{owner}</span>
              </span>
              {value && <span className="text-label-1-medium text-text-primary tabular-nums">{value}</span>}
            </div>
          </div>
        </div>
        {actions && <div className="flex items-center gap-2 *:flex-1 @2xl:*:flex-none">{actions}</div>}
      </div>
      {fields && fields.length > 0 && (
        <dl className="grid grid-cols-2 gap-6 border-t border-border-subtle pt-4 @2xl:grid-cols-4">
          {fields.map((f) => (
            <div key={f.label} className="flex min-w-0 flex-col gap-0.5">
              <dt className="text-label-3-medium text-text-tertiary">{f.label}</dt>
              <dd className="text-label-2-medium text-text-primary tabular-nums">{f.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </header>
  );
}
