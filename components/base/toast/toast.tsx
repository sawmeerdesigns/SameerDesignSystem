"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { ComponentType, ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import { RiAlertLine, RiCheckLine, RiCloseLine, RiErrorWarningLine, RiInformationLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Toast (Figma 665:2). Transient confirmation that needs no response.
 * Card: 360px, Surface/Raised, 1px Status/{Type}/Border, Radius/Default, Shadow/{Type}/4,
 * 12/8 padding, 8 gap. 20px Status/{Type}/Icon, optional Label-2 title over a Body-2 message
 * (Text/Primary), optional 20px close (Icon/Primary).
 *
 *   <Toaster />                                   // once, near the app root
 *   toast({ type: "success", title: "Deal saved", message: "Acme Corp renewal moved to Negotiation" });
 *
 * The Toaster is a polite live region (errors use role="alert"), so toasts are announced without
 * stealing focus. Each toast auto-dismisses after `duration` ms (default 6000); `Infinity` keeps it.
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export type ToastType = "success" | "warning" | "error" | "info";

const tones: Record<ToastType, { icon: IconComponent; iconColor: string; border: string; shadow: string }> = {
  success: { icon: RiCheckLine, iconColor: "text-status-success-icon", border: "border-status-success-border", shadow: "shadow-success-4" },
  warning: { icon: RiAlertLine, iconColor: "text-status-warning-icon", border: "border-status-warning-border", shadow: "shadow-warning-4" },
  error: { icon: RiErrorWarningLine, iconColor: "text-status-error-icon", border: "border-status-error-border", shadow: "shadow-error-4" },
  info: { icon: RiInformationLine, iconColor: "text-status-info-icon", border: "border-status-info-border", shadow: "shadow-info-4" },
};

export interface ToastProps {
  type?: ToastType;
  title?: ReactNode;
  message: ReactNode;
  /** Shows the close button when provided. */
  onClose?: () => void;
  className?: string;
}

/** The toast card. Rendered by `Toaster`; also usable on its own. */
export function Toast({ type = "success", title, message, onClose, className }: ToastProps) {
  const tone = tones[type];
  const Icon = tone.icon;
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cx(
        "flex w-[360px] max-w-full items-center gap-2 rounded-default border bg-surface-raised px-3 py-2",
        tone.border,
        tone.shadow,
        className,
      )}
    >
      <Icon aria-hidden className={cx("size-5 shrink-0", tone.iconColor)} />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 text-text-primary">
        {title && <p className="text-label-2-medium">{title}</p>}
        <p className="text-body-2-regular tabular-nums">{message}</p>
      </div>
      {onClose && (
        <AriaButton
          aria-label="Dismiss notification"
          onPress={onClose}
          className="-m-2.5 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-icon-primary outline-none transition-colors duration-120 hover:bg-surface-raised-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <RiCloseLine aria-hidden className="size-5" />
        </AriaButton>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ store */

export interface ToastOptions extends Omit<ToastProps, "onClose" | "className"> {
  /** ms before auto-dismiss. Default 6000; `Infinity` keeps it until closed. */
  duration?: number;
  /** Show the close button. Default true. */
  dismissible?: boolean;
}

type ToastRecord = ToastOptions & { id: number };

let items: ToastRecord[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

/** Show a toast; returns its id for `dismissToast`. */
export function toast(options: ToastOptions): number {
  const id = nextId++;
  items = [...items, { ...options, id }];
  emit();
  return id;
}

export function dismissToast(id: number) {
  items = items.filter((item) => item.id !== id);
  emit();
}

function ToastItem({ item }: { item: ToastRecord }) {
  const { id, duration = 6000, dismissible = true, ...props } = item;
  useEffect(() => {
    if (!Number.isFinite(duration)) return;
    const timer = setTimeout(() => dismissToast(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration]);
  return <Toast {...props} onClose={dismissible ? () => dismissToast(id) : undefined} />;
}

export interface ToasterProps {
  /** Max toasts visible; older ones drop off. Default 3. */
  limit?: number;
  className?: string;
}

/** Fixed region at the bottom-end of the viewport that renders queued toasts. Mount once. */
export function Toaster({ limit = 3, className }: ToasterProps) {
  const list = useSyncExternalStore(subscribe, () => items, () => items);
  return (
    <section
      aria-label="Notifications"
      aria-live="polite"
      className={cx("pointer-events-none fixed end-4 bottom-4 z-130 flex flex-col items-end gap-3 *:pointer-events-auto", className)}
    >
      {list.slice(-limit).map((item) => (
        <ToastItem key={item.id} item={item} />
      ))}
    </section>
  );
}
