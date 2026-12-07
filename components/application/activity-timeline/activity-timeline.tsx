import type { IconComponent } from "@/components/base/buttons/button";
import { RiArrowRightLine, RiCalendarEventLine, RiMailLine, RiPhoneLine, RiStickyNoteLine } from "@remixicon/react";
import { cx } from "@/utils/cx";

/**
 * Activity timeline. Calls, emails, notes, meetings and stage changes on a deal or contact,
 * newest first, grouped by day ("Today", "Yesterday", "Mon 30 Nov"). Each entry: type icon, title,
 * actor, time and an optional body. A quiet 1px guide line joins the icons within a day.
 * Pass `now` for a stable "Today" (server and client render the same groups).
 */

export type ActivityType = "call" | "email" | "note" | "meeting" | "stage";

export interface Activity {
  id: string;
  type: ActivityType;
  /** What happened, e.g. "Call with Dana Ruiz" or "Moved to Proposal". */
  title: string;
  actor: string;
  at: Date;
  body?: string;
}

export interface ActivityTimelineProps {
  activities: Activity[];
  now?: Date;
  className?: string;
}

const icons: Record<ActivityType, IconComponent> = {
  call: RiPhoneLine,
  email: RiMailLine,
  note: RiStickyNoteLine,
  meeting: RiCalendarEventLine,
  stage: RiArrowRightLine,
};

const typeLabel: Record<ActivityType, string> = { call: "Call", email: "Email", note: "Note", meeting: "Meeting", stage: "Stage change" };

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

function dayLabel(d: Date, now: Date) {
  const yesterday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
  if (dayKey(d) === dayKey(now)) return "Today";
  if (dayKey(d) === dayKey(yesterday)) return "Yesterday";
  return d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" }).replace(",", "");
}

export function ActivityTimeline({ activities, now = new Date(), className }: ActivityTimelineProps) {
  const sorted = [...activities].sort((a, b) => b.at.getTime() - a.at.getTime());
  const days = new Map<string, Activity[]>();
  for (const a of sorted) days.set(dayKey(a.at), [...(days.get(dayKey(a.at)) ?? []), a]);

  return (
    <div className={cx("flex flex-col gap-6", className)}>
      {[...days.values()].map((items) => (
        <section key={dayKey(items[0].at)} className="flex flex-col gap-3">
          <h3 className="text-label-2-medium text-text-secondary">{dayLabel(items[0].at, now)}</h3>
          <ol className="flex flex-col">
            {items.map((a, i) => {
              const Icon = icons[a.type];
              return (
                <li key={a.id} className="relative flex gap-3 pb-5 last:pb-0">
                  {i < items.length - 1 && <span aria-hidden className="absolute start-3.5 top-8 bottom-0 w-px bg-border-subtle" />}
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-border-subtle bg-surface-primary">
                    <Icon aria-hidden className="size-4 text-icon-secondary" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-label-1-medium text-text-primary">
                        <span className="sr-only">{typeLabel[a.type]}: </span>
                        {a.title}
                      </p>
                      <time dateTime={a.at.toISOString()} className="text-caption-1-medium text-text-tertiary tabular-nums">
                        {a.at.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
                      </time>
                    </div>
                    <p className="text-body-3-regular text-text-secondary">{a.actor}</p>
                    {a.body && <p className="text-body-2-regular text-text-primary">{a.body}</p>}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
