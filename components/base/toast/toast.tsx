"use client";

import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ComponentType, CSSProperties, ReactNode } from "react";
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
 *   toast({ type: "success", message: "Deal moved to Won", action: { label: "Undo", onPress: undo }, showProgress: true });
 *
 * The Toaster is a polite live region (errors use role="alert"), so toasts are announced without
 * stealing focus. `toast()` auto-dismisses after `duration` ms (default 5000, errors sticky); `Infinity`
 * or 0 keeps it. The timer pauses while the toast (or the Toaster stack) is hovered or focused.
 * The Toaster stacks toasts newest on top, older ones collapsed behind; hover or focus expands the list.
 */

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

export type ToastType = "success" | "warning" | "error" | "info";

const tones: Record<ToastType, { icon: IconComponent; iconColor: string; border: string; shadow: string; bar: string }> = {
  success: { icon: RiCheckLine, iconColor: "text-status-success-icon", border: "border-status-success-border", shadow: "shadow-success-3", bar: "bg-status-success-border" },
  warning: { icon: RiAlertLine, iconColor: "text-status-warning-icon", border: "border-status-warning-border", shadow: "shadow-warning-3", bar: "bg-status-warning-border" },
  error: { icon: RiErrorWarningLine, iconColor: "text-status-error-icon", border: "border-status-error-border", shadow: "shadow-error-3", bar: "bg-status-error-border" },
  info: { icon: RiInformationLine, iconColor: "text-status-info-icon", border: "border-status-info-border", shadow: "shadow-info-3", bar: "bg-status-info-border" },
};

export interface ToastProps {
  type?: ToastType;
  title?: ReactNode;
  message: ReactNode;
  /** Called by the close button, the action and the dismiss timer. */
  onClose?: () => void;
  /** Show the close button (needs `onClose`). Default true. */
  dismissible?: boolean;
  /** Inline text action, e.g. Undo. Pressing it runs `onPress`, then `onClose`. */
  action?: { label: string; onPress: () => void };
  /** ms until `onClose` is called. Omit, 0 or `Infinity` for no timer. Pauses on hover and focus. */
  duration?: number;
  /** Thin timer bar along the bottom edge (needs a finite `duration`). Static under reduced motion. */
  showProgress?: boolean;
  /** Hold the timer from outside (the Toaster pauses every toast while the stack is expanded). */
  paused?: boolean;
  className?: string;
}

const isTimed = (duration?: number): duration is number => !!duration && Number.isFinite(duration);

/** The toast card. Rendered by `Toaster`; also usable on its own. */
export function Toast({
  type = "success",
  title,
  message,
  onClose,
  dismissible = true,
  action,
  duration,
  showProgress,
  paused: pausedProp,
  className,
}: ToastProps) {
  const tone = tones[type];
  const Icon = tone.icon;
  const timed = isTimed(duration);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = !!pausedProp || hovered || focused;

  const onCloseRef = useRef(onClose);
  useEffect(() => void (onCloseRef.current = onClose));

  // Dismiss timer: counts down the remaining ms only while not paused.
  const remaining = useRef(duration ?? 0);
  useEffect(() => {
    if (!timed || paused) return;
    const start = Date.now();
    const timer = setTimeout(() => onCloseRef.current?.(), remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current -= Date.now() - start;
    };
  }, [timed, paused]);

  // Timer bar: a transform animation that pauses with the timer. Under reduced motion it stays full.
  const bar = useRef<HTMLSpanElement>(null);
  const anim = useRef<Animation | null>(null);
  useEffect(() => {
    const el = bar.current;
    if (!el || !timed || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    anim.current = el.animate([{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration, fill: "forwards" });
    return () => anim.current?.cancel();
  }, [timed, duration]);
  useEffect(() => {
    if (paused) anim.current?.pause();
    else anim.current?.play();
  }, [paused]);

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      className={cx(
        "relative flex w-[360px] max-w-full items-center gap-2 overflow-hidden rounded-default border bg-surface-raised px-3 py-2",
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
      {action && (
        <AriaButton
          onPress={() => {
            action.onPress();
            onClose?.();
          }}
          className="shrink-0 cursor-pointer rounded-small px-1.5 py-0.5 text-label-2-medium text-text-brand underline-offset-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          {action.label}
        </AriaButton>
      )}
      {onClose && dismissible && (
        <AriaButton
          aria-label="Dismiss notification"
          onPress={onClose}
          className="-m-2.5 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-icon-primary outline-none transition-colors duration-120 hover:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed focus-visible:ring-2 focus-visible:ring-focus-ring"
        >
          <RiCloseLine aria-hidden className="size-5" />
        </AriaButton>
      )}
      {showProgress && timed && (
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-border-subtle">
          <span ref={bar} className={cx("block h-full w-full ltr:origin-left rtl:origin-right", tone.bar)} />
        </span>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ store */

export interface ToastOptions extends Omit<ToastProps, "onClose" | "className" | "paused"> {
  /** ms before auto-dismiss. Default 5000 (errors: sticky); `Infinity` or 0 keeps it until closed. */
  duration?: number;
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

export interface ToasterProps {
  /** Max toasts kept; older ones drop off. Collapsed, at most 3 show behind the newest. Default 3. */
  limit?: number;
  className?: string;
}

// Collapsed stack: each older toast peeks 8px above the one in front, 5% smaller. Depth 3+ is hidden until expanded.
/** Sonner's collapsed stack (sonner 2.0.8 styles.css): each toast behind the front one lifts 14px and shrinks 5%,
 * takes the front toast's height and hides its content, so only its edge shows. */
const depthClass = [
  "",
  "-translate-y-3.5 scale-95 max-h-(--front-h) overflow-hidden *:opacity-0",
  "-translate-y-7 scale-90 max-h-(--front-h) overflow-hidden *:opacity-0",
];

/** Fixed region at the bottom-end of the viewport that renders queued toasts. Mount once. */
export function Toaster({ limit = 3, className }: ToasterProps) {
  const list = useSyncExternalStore(subscribe, () => items, () => items).slice(-limit);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const expanded = hovered || focused || list.length < 2;
  const ref = useRef<HTMLElement>(null);
  const [frontHeight, setFrontHeight] = useState(0);
  useLayoutEffect(() => {
    const front = ref.current?.lastElementChild as HTMLElement | null;
    if (!front) return;
    const ro = new ResizeObserver(() => setFrontHeight(front.offsetHeight));
    ro.observe(front);
    return () => ro.disconnect();
  }, [list.length]);
  return (
    <section
      ref={ref}
      style={{ "--front-h": `${frontHeight}px` } as CSSProperties}
      aria-label="Notifications"
      aria-live="polite"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      className={cx(
        "pointer-events-none fixed end-4 bottom-4 z-130 *:pointer-events-auto",
        expanded ? "flex flex-col items-end gap-3.5" : "grid justify-items-end",
        className,
      )}
    >
      {list.map(({ id, duration, type, ...props }, i) => {
        const depth = list.length - 1 - i;
        return (
          <Toast
            key={id}
            {...props}
            type={type}
            duration={duration ?? (type === "error" ? Infinity : 5000)}
            paused={expanded && list.length > 1}
            onClose={() => dismissToast(id)}
            className={cx(
              "origin-bottom motion-safe:transition-[transform,opacity,max-height] motion-safe:duration-400 motion-safe:ease-standard *:motion-safe:transition-opacity *:motion-safe:duration-400",
              !expanded && "col-start-1 row-start-1 self-end",
              !expanded && (depthClass[depth] ?? "invisible opacity-0"),
            )}
          />
        );
      })}
    </section>
  );
}
