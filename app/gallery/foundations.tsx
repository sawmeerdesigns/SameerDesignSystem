"use client";

import { Logo } from "@/components/foundations/brand/logo";
import { cx } from "@/utils/cx";

const COLORS: { group: string; tokens: { name: string; className: string }[] }[] = [
  { group: "white", tokens: [{ name: "white", className: "bg-white" }] },
  { group: "black", tokens: [{ name: "black", className: "bg-black" }] },
  { group: "brand", tokens: [{ name: "brand-50", className: "bg-brand-50" }, { name: "brand-100", className: "bg-brand-100" }, { name: "brand-200", className: "bg-brand-200" }, { name: "brand-300", className: "bg-brand-300" }, { name: "brand-400", className: "bg-brand-400" }, { name: "brand-500", className: "bg-brand-500" }, { name: "brand-600", className: "bg-brand-600" }, { name: "brand-700", className: "bg-brand-700" }, { name: "brand-800", className: "bg-brand-800" }, { name: "brand-900", className: "bg-brand-900" }, { name: "brand-950", className: "bg-brand-950" }] },
  { group: "gold", tokens: [{ name: "gold-50", className: "bg-gold-50" }, { name: "gold-100", className: "bg-gold-100" }, { name: "gold-200", className: "bg-gold-200" }, { name: "gold-300", className: "bg-gold-300" }, { name: "gold-400", className: "bg-gold-400" }, { name: "gold-500", className: "bg-gold-500" }, { name: "gold-600", className: "bg-gold-600" }, { name: "gold-700", className: "bg-gold-700" }, { name: "gold-800", className: "bg-gold-800" }, { name: "gold-900", className: "bg-gold-900" }, { name: "gold-950", className: "bg-gold-950" }] },
  { group: "neutral", tokens: [{ name: "neutral-0", className: "bg-neutral-0" }, { name: "neutral-50", className: "bg-neutral-50" }, { name: "neutral-100", className: "bg-neutral-100" }, { name: "neutral-200", className: "bg-neutral-200" }, { name: "neutral-300", className: "bg-neutral-300" }, { name: "neutral-400", className: "bg-neutral-400" }, { name: "neutral-500", className: "bg-neutral-500" }, { name: "neutral-600", className: "bg-neutral-600" }, { name: "neutral-700", className: "bg-neutral-700" }, { name: "neutral-800", className: "bg-neutral-800" }, { name: "neutral-900", className: "bg-neutral-900" }, { name: "neutral-950", className: "bg-neutral-950" }, { name: "neutral-975", className: "bg-neutral-975" }] },
  { group: "green", tokens: [{ name: "green-50", className: "bg-green-50" }, { name: "green-100", className: "bg-green-100" }, { name: "green-200", className: "bg-green-200" }, { name: "green-300", className: "bg-green-300" }, { name: "green-400", className: "bg-green-400" }, { name: "green-500", className: "bg-green-500" }, { name: "green-600", className: "bg-green-600" }, { name: "green-700", className: "bg-green-700" }, { name: "green-800", className: "bg-green-800" }, { name: "green-900", className: "bg-green-900" }, { name: "green-950", className: "bg-green-950" }] },
  { group: "amber", tokens: [{ name: "amber-50", className: "bg-amber-50" }, { name: "amber-100", className: "bg-amber-100" }, { name: "amber-200", className: "bg-amber-200" }, { name: "amber-300", className: "bg-amber-300" }, { name: "amber-400", className: "bg-amber-400" }, { name: "amber-500", className: "bg-amber-500" }, { name: "amber-600", className: "bg-amber-600" }, { name: "amber-700", className: "bg-amber-700" }, { name: "amber-800", className: "bg-amber-800" }, { name: "amber-900", className: "bg-amber-900" }, { name: "amber-950", className: "bg-amber-950" }] },
  { group: "red", tokens: [{ name: "red-50", className: "bg-red-50" }, { name: "red-100", className: "bg-red-100" }, { name: "red-200", className: "bg-red-200" }, { name: "red-300", className: "bg-red-300" }, { name: "red-400", className: "bg-red-400" }, { name: "red-500", className: "bg-red-500" }, { name: "red-600", className: "bg-red-600" }, { name: "red-700", className: "bg-red-700" }, { name: "red-800", className: "bg-red-800" }, { name: "red-900", className: "bg-red-900" }, { name: "red-950", className: "bg-red-950" }] },
  { group: "blue", tokens: [{ name: "blue-50", className: "bg-blue-50" }, { name: "blue-100", className: "bg-blue-100" }, { name: "blue-200", className: "bg-blue-200" }, { name: "blue-300", className: "bg-blue-300" }, { name: "blue-400", className: "bg-blue-400" }, { name: "blue-500", className: "bg-blue-500" }, { name: "blue-600", className: "bg-blue-600" }, { name: "blue-700", className: "bg-blue-700" }, { name: "blue-800", className: "bg-blue-800" }, { name: "blue-900", className: "bg-blue-900" }, { name: "blue-950", className: "bg-blue-950" }] },
  { group: "violet", tokens: [{ name: "violet-50", className: "bg-violet-50" }, { name: "violet-100", className: "bg-violet-100" }, { name: "violet-200", className: "bg-violet-200" }, { name: "violet-300", className: "bg-violet-300" }, { name: "violet-400", className: "bg-violet-400" }, { name: "violet-500", className: "bg-violet-500" }, { name: "violet-600", className: "bg-violet-600" }, { name: "violet-700", className: "bg-violet-700" }, { name: "violet-800", className: "bg-violet-800" }, { name: "violet-900", className: "bg-violet-900" }, { name: "violet-950", className: "bg-violet-950" }] },
  { group: "magenta", tokens: [{ name: "magenta-50", className: "bg-magenta-50" }, { name: "magenta-100", className: "bg-magenta-100" }, { name: "magenta-200", className: "bg-magenta-200" }, { name: "magenta-300", className: "bg-magenta-300" }, { name: "magenta-400", className: "bg-magenta-400" }, { name: "magenta-500", className: "bg-magenta-500" }, { name: "magenta-600", className: "bg-magenta-600" }, { name: "magenta-700", className: "bg-magenta-700" }, { name: "magenta-800", className: "bg-magenta-800" }, { name: "magenta-900", className: "bg-magenta-900" }, { name: "magenta-950", className: "bg-magenta-950" }] },
  { group: "teal", tokens: [{ name: "teal-50", className: "bg-teal-50" }, { name: "teal-100", className: "bg-teal-100" }, { name: "teal-200", className: "bg-teal-200" }, { name: "teal-300", className: "bg-teal-300" }, { name: "teal-400", className: "bg-teal-400" }, { name: "teal-500", className: "bg-teal-500" }, { name: "teal-600", className: "bg-teal-600" }, { name: "teal-700", className: "bg-teal-700" }, { name: "teal-800", className: "bg-teal-800" }, { name: "teal-900", className: "bg-teal-900" }, { name: "teal-950", className: "bg-teal-950" }] },
  { group: "alpha", tokens: [{ name: "alpha-black-5", className: "bg-alpha-black-5" }, { name: "alpha-black-10", className: "bg-alpha-black-10" }, { name: "alpha-black-20", className: "bg-alpha-black-20" }, { name: "alpha-black-40", className: "bg-alpha-black-40" }, { name: "alpha-black-60", className: "bg-alpha-black-60" }, { name: "alpha-black-80", className: "bg-alpha-black-80" }, { name: "alpha-white-5", className: "bg-alpha-white-5" }, { name: "alpha-white-10", className: "bg-alpha-white-10" }, { name: "alpha-white-20", className: "bg-alpha-white-20" }, { name: "alpha-white-40", className: "bg-alpha-white-40" }, { name: "alpha-white-60", className: "bg-alpha-white-60" }, { name: "alpha-white-80", className: "bg-alpha-white-80" }] },
  { group: "surface", tokens: [{ name: "surface-primary", className: "bg-surface-primary" }, { name: "surface-primary-hover", className: "bg-surface-primary-hover" }, { name: "surface-primary-pressed", className: "bg-surface-primary-pressed" }, { name: "surface-primary-selected", className: "bg-surface-primary-selected" }, { name: "surface-secondary", className: "bg-surface-secondary" }, { name: "surface-secondary-hover", className: "bg-surface-secondary-hover" }, { name: "surface-secondary-pressed", className: "bg-surface-secondary-pressed" }, { name: "surface-secondary-selected", className: "bg-surface-secondary-selected" }, { name: "surface-tertiary", className: "bg-surface-tertiary" }, { name: "surface-tertiary-hover", className: "bg-surface-tertiary-hover" }, { name: "surface-tertiary-pressed", className: "bg-surface-tertiary-pressed" }, { name: "surface-raised", className: "bg-surface-raised" }, { name: "surface-raised-hover", className: "bg-surface-raised-hover" }, { name: "surface-raised-pressed", className: "bg-surface-raised-pressed" }, { name: "surface-raised-selected", className: "bg-surface-raised-selected" }, { name: "surface-icon", className: "bg-surface-icon" }, { name: "surface-icon-hover", className: "bg-surface-icon-hover" }, { name: "surface-icon-pressed", className: "bg-surface-icon-pressed" }, { name: "surface-icon-selected", className: "bg-surface-icon-selected" }, { name: "surface-icon-disabled", className: "bg-surface-icon-disabled" }, { name: "surface-disabled", className: "bg-surface-disabled" }, { name: "surface-inverse", className: "bg-surface-inverse" }, { name: "surface-backdrop", className: "bg-surface-backdrop" }, { name: "surface-scrim", className: "bg-surface-scrim" }] },
  { group: "text", tokens: [{ name: "text-primary", className: "bg-text-primary" }, { name: "text-secondary", className: "bg-text-secondary" }, { name: "text-tertiary", className: "bg-text-tertiary" }, { name: "text-disabled", className: "bg-text-disabled" }, { name: "text-inverse", className: "bg-text-inverse" }, { name: "text-brand", className: "bg-text-brand" }, { name: "text-link", className: "bg-text-link" }, { name: "text-destructive", className: "bg-text-destructive" }, { name: "text-success", className: "bg-text-success" }, { name: "text-warning", className: "bg-text-warning" }, { name: "text-info", className: "bg-text-info" }, { name: "text-button-primary", className: "bg-text-button-primary" }, { name: "text-button-neutral", className: "bg-text-button-neutral" }, { name: "text-button-destructive", className: "bg-text-button-destructive" }] },
  { group: "icon", tokens: [{ name: "icon-primary", className: "bg-icon-primary" }, { name: "icon-secondary", className: "bg-icon-secondary" }, { name: "icon-tertiary", className: "bg-icon-tertiary" }, { name: "icon-placeholder", className: "bg-icon-placeholder" }, { name: "icon-disabled", className: "bg-icon-disabled" }, { name: "icon-inverse", className: "bg-icon-inverse" }, { name: "icon-brand", className: "bg-icon-brand" }, { name: "icon-destructive", className: "bg-icon-destructive" }, { name: "icon-success", className: "bg-icon-success" }, { name: "icon-warning", className: "bg-icon-warning" }, { name: "icon-info", className: "bg-icon-info" }, { name: "icon-on-destructive", className: "bg-icon-on-destructive" }, { name: "icon-on-ai", className: "bg-icon-on-ai" }, { name: "icon-button-primary", className: "bg-icon-button-primary" }, { name: "icon-button-neutral", className: "bg-icon-button-neutral" }, { name: "icon-button-destructive", className: "bg-icon-button-destructive" }] },
  { group: "border", tokens: [{ name: "border-subtle", className: "bg-border-subtle" }, { name: "border-default", className: "bg-border-default" }, { name: "border-strong", className: "bg-border-strong" }, { name: "border-focus", className: "bg-border-focus" }, { name: "border-selected", className: "bg-border-selected" }, { name: "border-disabled", className: "bg-border-disabled" }, { name: "border-inverse", className: "bg-border-inverse" }, { name: "border-destructive", className: "bg-border-destructive" }, { name: "border-success", className: "bg-border-success" }, { name: "border-warning", className: "bg-border-warning" }, { name: "border-info", className: "bg-border-info" }] },
  { group: "action", tokens: [{ name: "action-primary", className: "bg-action-primary" }, { name: "action-primary-hover", className: "bg-action-primary-hover" }, { name: "action-primary-pressed", className: "bg-action-primary-pressed" }, { name: "action-primary-focused", className: "bg-action-primary-focused" }, { name: "action-primary-selected", className: "bg-action-primary-selected" }, { name: "action-primary-disabled", className: "bg-action-primary-disabled" }, { name: "action-neutral", className: "bg-action-neutral" }, { name: "action-neutral-hover", className: "bg-action-neutral-hover" }, { name: "action-neutral-pressed", className: "bg-action-neutral-pressed" }, { name: "action-neutral-focused", className: "bg-action-neutral-focused" }, { name: "action-neutral-selected", className: "bg-action-neutral-selected" }, { name: "action-neutral-disabled", className: "bg-action-neutral-disabled" }, { name: "action-destructive", className: "bg-action-destructive" }, { name: "action-destructive-hover", className: "bg-action-destructive-hover" }, { name: "action-destructive-pressed", className: "bg-action-destructive-pressed" }, { name: "action-destructive-focused", className: "bg-action-destructive-focused" }, { name: "action-destructive-selected", className: "bg-action-destructive-selected" }, { name: "action-destructive-disabled", className: "bg-action-destructive-disabled" }, { name: "action-inverse", className: "bg-action-inverse" }] },
  { group: "focus", tokens: [{ name: "focus-default", className: "bg-focus-default" }, { name: "focus-inverse", className: "bg-focus-inverse" }, { name: "focus-destructive", className: "bg-focus-destructive" }] },
  { group: "status", tokens: [{ name: "status-success-surface", className: "bg-status-success-surface" }, { name: "status-success-text", className: "bg-status-success-text" }, { name: "status-success-icon", className: "bg-status-success-icon" }, { name: "status-success-border", className: "bg-status-success-border" }, { name: "status-error-surface", className: "bg-status-error-surface" }, { name: "status-error-text", className: "bg-status-error-text" }, { name: "status-error-icon", className: "bg-status-error-icon" }, { name: "status-error-border", className: "bg-status-error-border" }, { name: "status-warning-surface", className: "bg-status-warning-surface" }, { name: "status-warning-text", className: "bg-status-warning-text" }, { name: "status-warning-icon", className: "bg-status-warning-icon" }, { name: "status-warning-border", className: "bg-status-warning-border" }, { name: "status-info-surface", className: "bg-status-info-surface" }, { name: "status-info-text", className: "bg-status-info-text" }, { name: "status-info-icon", className: "bg-status-info-icon" }, { name: "status-info-border", className: "bg-status-info-border" }] },
  { group: "data", tokens: [{ name: "data-categorical-1", className: "bg-data-categorical-1" }, { name: "data-categorical-2", className: "bg-data-categorical-2" }, { name: "data-categorical-3", className: "bg-data-categorical-3" }, { name: "data-categorical-4", className: "bg-data-categorical-4" }, { name: "data-categorical-5", className: "bg-data-categorical-5" }, { name: "data-categorical-6", className: "bg-data-categorical-6" }, { name: "data-categorical-7", className: "bg-data-categorical-7" }, { name: "data-categorical-8", className: "bg-data-categorical-8" }, { name: "data-positive", className: "bg-data-positive" }, { name: "data-negative", className: "bg-data-negative" }, { name: "data-neutral", className: "bg-data-neutral" }, { name: "data-emphasis", className: "bg-data-emphasis" }] },
  { group: "ai", tokens: [{ name: "ai-accent-start", className: "bg-ai-accent-start" }, { name: "ai-accent-mid", className: "bg-ai-accent-mid" }, { name: "ai-accent-end", className: "bg-ai-accent-end" }, { name: "ai-surface", className: "bg-ai-surface" }, { name: "ai-surface-start", className: "bg-ai-surface-start" }, { name: "ai-surface-mid", className: "bg-ai-surface-mid" }, { name: "ai-surface-end", className: "bg-ai-surface-end" }, { name: "ai-text", className: "bg-ai-text" }, { name: "ai-icon", className: "bg-ai-icon" }, { name: "ai-border", className: "bg-ai-border" }] },
];

// Size / line-height in px (titles: desktop step of the responsive scale).
const TYPE: [string, string, string][] = [
  ["Title 1", "text-title-1-semibold", "40 / 50"],
  ["Title 2", "text-title-2-semibold", "32 / 40"],
  ["Title 3", "text-title-3-semibold", "28 / 36"],
  ["Heading 1", "text-heading-1-semibold", "24 / 32"],
  ["Heading 2", "text-heading-2-semibold", "20 / 28"],
  ["Heading 3", "text-heading-3-semibold", "18 / 26"],
  ["Heading 4", "text-heading-4-semibold", "16 / 24"],
  ["Body 1", "text-body-1-regular", "16 / 24"],
  ["Body 2", "text-body-2-regular", "14 / 21"],
  ["Body 3", "text-body-3-regular", "13 / 20"],
  ["Label 1", "text-label-1-medium", "14 / 20"],
  ["Label 2", "text-label-2-medium", "12 / 16"],
  ["Label 3", "text-label-3-medium", "11 / 14"],
  ["Caption 1", "text-caption-1-medium", "10 / 16"],
  ["Caption 1", "text-caption-1-semibold", "10 / 16"],
  ["Caption 2", "text-caption-2-medium", "8 / 13"],
  ["Caption 2", "text-caption-2-semibold", "8 / 13"],
  ["Code 1", "text-code-1-regular", "14 / 21"],
  ["Code 2", "text-code-2-regular", "12 / 18"],
];

const RADII: [string, string, string][] = [
  ["None", "rounded-none", "0"],
  ["Small", "rounded-small", "6"],
  ["Default", "rounded-default", "8"],
  ["Large", "rounded-large", "12"],
  ["Full", "rounded-full", "9999"],
];

const SHADOWS: [string, string[]][] = [
  ["white", ["shadow-white-1", "shadow-white-2", "shadow-white-3", "shadow-white-4", "shadow-white-5"]],
  ["brand", ["shadow-brand-1", "shadow-brand-2", "shadow-brand-3", "shadow-brand-4", "shadow-brand-5"]],
  ["success", ["shadow-success-1", "shadow-success-2", "shadow-success-3", "shadow-success-4", "shadow-success-5"]],
  ["warning", ["shadow-warning-1", "shadow-warning-2", "shadow-warning-3", "shadow-warning-4", "shadow-warning-5"]],
  ["error", ["shadow-error-1", "shadow-error-2", "shadow-error-3", "shadow-error-4", "shadow-error-5"]],
  ["info", ["shadow-info-1", "shadow-info-2", "shadow-info-3", "shadow-info-4", "shadow-info-5"]],
  ["ai", ["shadow-ai-1", "shadow-ai-2", "shadow-ai-3", "shadow-ai-4", "shadow-ai-5"]],
];

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="text-heading-2-semibold text-text-primary">{children}</h2>;
}

function Swatches({ mode }: { mode: "light" | "dark" }) {
  return (
    <div className={cx(mode === "dark" && "dark", "flex flex-col gap-6 rounded-large bg-surface-primary p-6 text-text-primary")}>
      <p className="text-label-1-medium text-text-secondary">{mode === "dark" ? "Dark" : "Light"}</p>
      {COLORS.map(({ group, tokens }) => (
        <div key={group} className="flex flex-col gap-2">
          <p className="text-label-2-medium text-text-tertiary">{group}</p>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(8rem,1fr))] gap-x-3 gap-y-2">
            {tokens.map((t) => (
              <div key={t.name} className="flex min-w-0 flex-col gap-1">
                <div className={cx("h-8 rounded-small border border-border-subtle", t.className)} />
                <code title={t.name} className="truncate text-code-2-regular text-text-secondary">{t.name}</code>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function FoundationsGallery() {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4">
        <Heading>Logo</Heading>
        <div className="flex items-center gap-6">
          <Logo />
          <Logo type="wordmark" />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>Colour · semantic tokens</Heading>
        <div className="grid gap-6 lg:grid-cols-2">
          <Swatches mode="light" />
          <Swatches mode="dark" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {["bg-ai-gradient", "bg-ai-surface-gradient"].map((className) => (
            <div key={className} className="flex flex-col gap-1">
              <div className={cx("h-12 rounded-default border border-border-subtle", className)} />
              <code className="text-code-2-regular text-text-secondary">{className}</code>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>Type scale</Heading>
        <div className="flex flex-col">
          {TYPE.map(([label, className, metrics]) => (
            <div key={className} className="flex items-baseline gap-6 border-b border-border-subtle py-3">
              <div className="flex w-56 shrink-0 flex-col gap-1">
                <span className="text-label-2-medium text-text-secondary">{label}</span>
                <code className="text-code-2-regular text-text-tertiary tabular-nums">{metrics} · {className.replace("text-", "")}</code>
              </div>
              <span className={cx(className, "min-w-0 text-text-primary tabular-nums")}>Northwind Traders renewal, $48,000 closing Dec 18</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>Radius</Heading>
        <div className="flex flex-wrap gap-6">
          {RADII.map(([label, className, px]) => (
            <div key={label} className="flex flex-col items-center gap-2">
              <div className={cx("size-20 border border-border-default bg-surface-secondary", className)} />
              <span className="flex items-baseline gap-2">
                <span className="text-label-2-medium text-text-secondary">{label}</span>
                <code className="text-code-2-regular text-text-tertiary tabular-nums">{px}</code>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <Heading>Shadows</Heading>
        {SHADOWS.map(([family, tiers]) => (
          <div
            key={family}
            className={cx(family === "white" && "dark", "flex flex-col gap-3 rounded-large bg-surface-secondary p-8")}
          >
            <code className="text-code-2-regular text-text-secondary">shadow-{family}-1…5</code>
            <div className="flex flex-wrap gap-10">
              {tiers.map((className, i) => (
                <div key={className} className={cx("flex size-24 items-center justify-center rounded-large bg-surface-secondary", className)}>
                  <span className="text-label-2-medium text-text-secondary tabular-nums">Tier {i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="flex flex-col gap-4">
        <Heading>Grid &amp; container</Heading>
        <div className="page-container">
          <div className="page-grid">
            {Array.from({ length: 12 }, (_, i) => (
              <div key={i} className="flex h-16 items-end justify-center rounded-small bg-surface-icon pb-2 text-code-2-regular text-text-tertiary tabular-nums max-md:[&:nth-child(n+5)]:hidden max-lg:[&:nth-child(n+9)]:hidden">
                {i + 1}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-jumper-32-24 bg-surface-secondary p-jumper-64-48">
          <p className="text-body-2-regular text-text-secondary tabular-nums">
          Responsive spacing <code className="text-code-2-regular text-text-tertiary">p-jumper-64-48</code> · 24 / 48 / 64 px
        </p>
        </div>
      </section>
    </div>
  );
}
