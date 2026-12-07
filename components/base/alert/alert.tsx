"use client";

import type { ComponentType, ReactNode } from "react";
import { Button as AriaButton, Link as AriaLink } from "react-aria-components";
import { RiAlertLine, RiArrowRightLine, RiCheckLine, RiCloseLine, RiErrorWarningLine, RiInformationLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Alert (Figma 468:34). Inline, persistent status. Tone drives surface, border, icon and title colour.
 * - Banner: flush, Status/{Tone}/Surface + Border, Radius/Default, 12/8 padding, 8 gap; type icon,
 *   optional 16px leading/trailing icons, Label-1 title (Status/{Tone}/Text) over Body-3 message
 *   (Text/Secondary), optional close.
 * - Card: elevated, Radius/Large, 12 padding, 4 gap, Shadow/{Tone}/1; icon + title row, message,
 *   optional Label-2 link with arrow for the next step.
 *
 *   <Alert tone="error" title="Payment failed" onClose={hide}>The card was declined.</Alert>
 *   <Alert variant="card" tone="info" title="New import" link={{ label: "Review", href: "/imports" }}>…</Alert>
 *
 * Errors and warnings use role="alert"; success and info use role="status".
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export type AlertTone = "success" | "warning" | "error" | "info";

const tones: Record<AlertTone, { icon: IconComponent; surface: string; border: string; text: string; iconColor: string; shadow: string }> = {
  success: {
    icon: RiCheckLine,
    surface: "bg-status-success-surface",
    border: "border-status-success-border",
    text: "text-status-success-text",
    iconColor: "text-status-success-icon",
    shadow: "shadow-success-1",
  },
  warning: {
    icon: RiAlertLine,
    surface: "bg-status-warning-surface",
    border: "border-status-warning-border",
    text: "text-status-warning-text",
    iconColor: "text-status-warning-icon",
    shadow: "shadow-warning-1",
  },
  error: {
    icon: RiErrorWarningLine,
    surface: "bg-status-error-surface",
    border: "border-status-error-border",
    text: "text-status-error-text",
    iconColor: "text-status-error-icon",
    shadow: "shadow-error-1",
  },
  info: {
    icon: RiInformationLine,
    surface: "bg-status-info-surface",
    border: "border-status-info-border",
    text: "text-status-info-text",
    iconColor: "text-status-info-icon",
    shadow: "shadow-info-1",
  },
};

export interface AlertProps {
  variant?: "banner" | "card";
  tone?: AlertTone;
  title?: ReactNode;
  /** The message (required in Figma). */
  children: ReactNode;
  /** Shows the close control (banner) when provided. */
  onClose?: () => void;
  /** Banner only: extra 16px icon before the text. */
  leadingIcon?: IconComponent;
  /** Banner only: extra 16px icon after the text. */
  trailingIcon?: IconComponent;
  /** Card only: next-step link. */
  link?: { label: string; href?: string; onPress?: () => void };
  className?: string;
}

const focusRing = "outline-none focus-visible:ring-2 focus-visible:ring-focus-ring";

export function Alert({ variant = "banner", tone = "info", title, children, onClose, leadingIcon: Leading, trailingIcon: Trailing, link, className }: AlertProps) {
  const t = tones[tone];
  const Icon = t.icon;
  const role = tone === "error" || tone === "warning" ? "alert" : "status";

  if (variant === "card") {
    return (
      <div role={role} className={cx("flex w-[340px] max-w-full flex-col gap-3 rounded-large border p-3", t.surface, t.border, t.shadow, className)}>
        {/* Header and body read as one group (4px); the next-step link sits apart (12px). */}
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-1">
            <Icon aria-hidden className={cx("size-5 shrink-0", t.iconColor)} />
            {title && <p className={cx("min-w-0 flex-1 text-label-1-medium", t.text)}>{title}</p>}
            {onClose && <CloseButton onPress={onClose} />}
          </div>
          <div className="text-body-3-regular text-text-secondary tabular-nums">{children}</div>
        </div>
        {link && (
          <AriaLink
            href={link.href}
            onPress={link.onPress}
            className={cx("flex w-fit cursor-pointer items-center gap-0.5 rounded-small text-label-2-medium underline-offset-2 hover:underline", t.text, focusRing)}
          >
            {link.label}
            <RiArrowRightLine aria-hidden className="size-4 rtl:-scale-x-100" />
          </AriaLink>
        )}
      </div>
    );
  }

  return (
    <div role={role} className={cx("flex w-full items-start gap-2 rounded-default border px-3 py-2", t.surface, t.border, className)}>
      <Icon aria-hidden className={cx("size-5 shrink-0", t.iconColor)} />
      {Leading && <Leading aria-hidden className={cx("mt-0.5 size-4 shrink-0", t.iconColor)} />}
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        {title && <p className={cx("text-label-1-medium", t.text)}>{title}</p>}
        <div className="text-body-3-regular text-text-secondary tabular-nums">{children}</div>
      </div>
      {Trailing && <Trailing aria-hidden className={cx("mt-0.5 size-4 shrink-0", t.iconColor)} />}
      {onClose && <CloseButton onPress={onClose} />}
    </div>
  );
}

function CloseButton({ onPress }: { onPress: () => void }) {
  return (
    <AriaButton
      aria-label="Dismiss"
      onPress={onPress}
      className={cx("-m-2.5 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-icon-primary transition-colors duration-120 hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed", focusRing)}
    >
      <RiCloseLine aria-hidden className="size-5" />
    </AriaButton>
  );
}
