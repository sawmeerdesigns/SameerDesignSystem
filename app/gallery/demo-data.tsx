/** Demo data and helpers shared, unchanged, by several gallery, usage and anatomy modules. */

import type { ReactNode } from "react";
import { RiAlignLeft, RiContractLeftRightLine, RiEqualizerLine, RiText, RiTranslate2 } from "@remixicon/react";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge, type BadgeColor } from "@/components/base/badge/badge";
import { cx } from "@/utils/cx";

export const isEmail = (t: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);

export const MONTHS = [
  { label: "Jan", current: 390, previous: 300 },
  { label: "Feb", current: 120, previous: 340 },
  { label: "Mar", current: 230, previous: 290 },
  { label: "Apr", current: 176, previous: 250 },
  { label: "May", current: 150, previous: 330 },
  { label: "Jun", current: 110, previous: 200 },
  { label: "Jul", current: 290, previous: 390 },
  { label: "Aug", current: 220, previous: 330 },
  { label: "Sep", current: 130, previous: 100 },
  { label: "Oct", current: 250, previous: 210 },
  { label: "Nov", current: 276, previous: 240 },
  { label: "Dec", current: 360, previous: 386 },
];

export const DAYS = [
  { label: "21", calls: 100, emails: 76, meetings: 96 },
  { label: "22", calls: 136, emails: 70, meetings: 26 },
  { label: "23", calls: 130, emails: 46, meetings: 30 },
  { label: "24", calls: 120, emails: 50, meetings: 30 },
  { label: "25", calls: 210, emails: 36, meetings: 50 },
  { label: "26", calls: 156, emails: 76, meetings: 26 },
  { label: "27", calls: 170, emails: 36, meetings: 26 },
];

export const TRANSFORMS = [
  { id: "change-tone", label: "Change tone", icon: RiEqualizerLine },
  { id: "translate", label: "Translate", icon: RiTranslate2 },
  { id: "shorter", label: "Make shorter", icon: RiContractLeftRightLine },
  { id: "longer", label: "Make longer", icon: RiAlignLeft },
  { id: "simplify", label: "Simplify", icon: RiText },
];

type Health = "At risk" | "Stalled" | "On track" | "New";
export const HEALTH_COLOR: Record<Health, BadgeColor> = { "At risk": "error", Stalled: "warning", "On track": "success", New: "info" };

export type Deal = { name: string; company: string; owner: string; stage: string; color: BadgeColor; value: string };
export const DEALS: Deal[] = [
  { name: "Northwind renewal", company: "Northwind Traders", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$48,000" },
  { name: "Acme Corp expansion", company: "Acme Corp", owner: "Jordan Lee", stage: "Negotiation", color: "warning", value: "$126,500" },
  { name: "Globex onboarding", company: "Globex", owner: "Priya Shah", stage: "Qualified", color: "neutral", value: "$32,000" },
  { name: "Initech platform", company: "Initech", owner: "Maya Chen", stage: "Closed won", color: "success", value: "$84,200" },
  { name: "Umbrella pilot", company: "Umbrella Health", owner: "Grace Lin", stage: "Proposal", color: "info", value: "$18,750" },
];

export function DealRow({ deal, trailing }: { deal: Deal; trailing?: ReactNode }) {
  return (
    <div className="flex h-12 items-center gap-3 border-b border-border-subtle px-4 last:border-b-0">
      <Avatar name={deal.company} size="sm" decorative />
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="truncate text-label-2-medium text-text-primary">{deal.name}</span>
        <span className="truncate text-caption-1-medium text-text-tertiary">{deal.company}</span>
      </div>
      <span className="w-32 truncate text-body-3-regular text-text-secondary">{deal.owner}</span>
      <span className="w-28">
        <Badge size="sm" color={deal.color} dot>
          {deal.stage}
        </Badge>
      </span>
      <span className="w-24 text-end text-label-2-medium text-text-primary tabular-nums">{deal.value}</span>
      {trailing}
    </div>
  );
}

export function DealTable({ deals = DEALS, className }: { deals?: Deal[]; className?: string }) {
  return (
    <div className={cx("min-w-fit overflow-hidden rounded-large border border-border-subtle bg-surface-raised", className)}>
      {deals.map((d) => (
        <DealRow key={d.name} deal={d} />
      ))}
    </div>
  );
}

/** Dims everything under a static overlay. */
export function Scrim() {
  return <div aria-hidden className="absolute inset-0 bg-surface-scrim" />;
}
