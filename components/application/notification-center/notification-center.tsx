"use client";

import type { ReactNode } from "react";
import { Button as AriaButton } from "react-aria-components";
import { RiAlarmLine, RiAtLine, RiCheckDoubleLine, RiNotification3Line, RiUserAddLine } from "@remixicon/react";
import type { IconComponent } from "@/components/base/buttons/button";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Avatar } from "@/components/base/avatar/avatar";
import { CountBadge } from "@/components/base/badge/count-badge";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { Popover, PopoverTrigger } from "@/components/base/popover/popover";
import { Tab, TabList, TabPanel, Tabs } from "@/components/base/tabs/tabs";
import { cx } from "@/utils/cx";

/**
 * NotificationCenter: tabbed list of notifications grouped by `group` (in order of first
 * appearance), unread items marked with a gold dot. Each tab filters the items and has its own
 * empty state. Items without an actor show an icon for their `type`. Groups sit 16px apart, rows 0;
 * within a row title / body / time are 2px apart. `isLoading` shows four row-shaped skeletons (aria-busy).
 *
 * NotificationTrigger: bell IconButton with an unread count that opens the panel in a popover.
 */

export interface NotificationItem {
  id: string;
  /** Person who caused it; shows their avatar. */
  actor?: string;
  /** Avatar image for `actor`. */
  avatar?: string;
  title: ReactNode;
  body?: ReactNode;
  /** Already formatted, e.g. "12 min ago". */
  time: string;
  group: "Today" | "Earlier" | (string & {});
  unread: boolean;
  type?: "mention" | "assigned" | "reminder" | (string & {});
  /** Row is shown but cannot be opened. */
  isDisabled?: boolean;
}

export interface NotificationTab {
  id: string;
  label: string;
  filter?: (item: NotificationItem) => boolean;
  emptyTitle?: string;
  emptyDescription?: string;
}

export const DEFAULT_NOTIFICATION_TABS: NotificationTab[] = [
  { id: "all", label: "All", emptyTitle: "You're all caught up", emptyDescription: "Mentions, assigned deals and reminders will show up here" },
  { id: "mentions", label: "Mentions", filter: (n) => n.type === "mention", emptyTitle: "No mentions", emptyDescription: "When someone @mentions you, it shows up here" },
  { id: "assigned", label: "Assigned", filter: (n) => n.type === "assigned", emptyTitle: "Nothing assigned", emptyDescription: "Deals and tasks assigned to you show up here" },
];

const TYPE_ICON: Record<string, IconComponent> = { mention: RiAtLine, assigned: RiUserAddLine, reminder: RiAlarmLine };

export interface NotificationCenterProps {
  items: NotificationItem[];
  tabs?: NotificationTab[];
  defaultTab?: string;
  title?: string;
  showHeader?: boolean;
  /** Shows "Mark all as read" in the header; disabled when nothing is unread. */
  onMarkAllRead?: () => void;
  onItemPress?: (item: NotificationItem) => void;
  isLoading?: boolean;
  className?: string;
}

export function NotificationCenter({
  items,
  tabs = DEFAULT_NOTIFICATION_TABS,
  defaultTab,
  title = "Notifications",
  showHeader = true,
  onMarkAllRead,
  onItemPress,
  isLoading,
  className,
}: NotificationCenterProps) {
  const hasUnread = items.some((n) => n.unread);
  return (
    <div className={cx("flex w-90 max-w-full flex-col overflow-hidden rounded-default border border-border-default bg-surface-raised shadow-white-2", className)}>
      {showHeader && (
        <div className="flex min-h-11 items-center justify-between gap-2 px-4 pt-3">
          <h3 className="text-label-1-medium text-text-primary">{title}</h3>
          {onMarkAllRead && (
            <Button size="sm" variant="ghost" leadingIcon={RiCheckDoubleLine} onPress={onMarkAllRead} isDisabled={!hasUnread}>
              Mark all as read
            </Button>
          )}
        </div>
      )}
      <Tabs defaultSelectedKey={defaultTab} className="gap-0">
        <TabList aria-label={`${title} filter`} className="border-b border-border-subtle px-2">
          {tabs.map((t) => (
            <Tab key={t.id} id={t.id}>
              {t.label}
            </Tab>
          ))}
        </TabList>
        {tabs.map((t) => {
          const list = t.filter ? items.filter(t.filter) : items;
          return (
            <TabPanel key={t.id} id={t.id} className="max-h-110 overflow-y-auto pb-2">
              {isLoading ? (
                <NotificationSkeleton />
              ) : list.length ? (
                <NotificationList items={list} onItemPress={onItemPress} />
              ) : (
                <EmptyState icon={RiNotification3Line} title={t.emptyTitle ?? "Nothing here yet"} description={t.emptyDescription} className="px-6 py-10" />
              )}
            </TabPanel>
          );
        })}
      </Tabs>
    </div>
  );
}

function NotificationSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col pt-2">
      <span role="status" className="sr-only">
        Loading notifications
      </span>
      {[0, 1, 2, 3].map((i) => (
        <div key={i} className="flex items-start gap-3 px-4 py-2">
          <SkeletonBlock className="size-8 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2 pt-0.5">
            <SkeletonBlock className={i % 2 ? "w-3/5" : "w-4/5"} />
            <SkeletonBlock className="h-3 w-1/4" />
          </div>
        </div>
      ))}
    </div>
  );
}

function NotificationList({ items, onItemPress }: { items: NotificationItem[]; onItemPress?: (item: NotificationItem) => void }) {
  const groups = [...new Set(items.map((n) => n.group))];
  return (
    <div className="flex flex-col">
      {groups.map((g) => (
        <section key={g} aria-label={g} className="flex flex-col pt-4 first:pt-2">
          <h4 className="px-4 pb-1 text-caption-1-medium text-text-tertiary">{g}</h4>
          <ul className="flex flex-col">
            {items
              .filter((n) => n.group === g)
              .map((n) => (
                <li key={n.id}>
                  <NotificationRow item={n} onPress={onItemPress} />
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function NotificationRow({ item: n, onPress }: { item: NotificationItem; onPress?: (item: NotificationItem) => void }) {
  const Icon = TYPE_ICON[n.type ?? ""] ?? RiNotification3Line;
  const content = (
    <>
      {n.actor ? (
        <Avatar name={n.actor} src={n.avatar} size="md" decorative />
      ) : (
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-secondary">
          <Icon aria-hidden className="size-4 text-icon-secondary group-data-disabled:text-icon-disabled" />
        </span>
      )}
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className={cx("text-body-2-regular group-data-disabled:text-text-disabled", n.unread ? "text-text-primary" : "text-text-secondary")}>{n.title}</span>
        {n.body && <span className="line-clamp-2 text-body-3-regular text-text-secondary group-data-disabled:text-text-disabled">{n.body}</span>}
        <span className="text-caption-1-medium text-text-tertiary tabular-nums group-data-disabled:text-text-disabled">{n.time}</span>
      </span>
      {n.unread && <CountBadge size="md" label="Unread" className="mt-1.5" />}
    </>
  );
  const rowClass = "flex w-full items-start gap-3 px-4 py-2 text-start";
  return onPress ? (
    <AriaButton
      onPress={() => onPress(n)}
      isDisabled={n.isDisabled}
      className={cx(
        rowClass,
        "group cursor-pointer outline-none transition-colors duration-120 ease-standard motion-reduce:transition-none",
        "data-hovered:bg-surface-raised-hover data-pressed:bg-surface-raised-pressed",
        "data-focus-visible:ring-2 data-focus-visible:ring-focus-ring data-focus-visible:ring-inset",
        "data-disabled:cursor-not-allowed",
      )}
    >
      {content}
    </AriaButton>
  ) : (
    <div className={rowClass}>{content}</div>
  );
}

/* ---------------------------------------------------------------- Trigger */

export interface NotificationTriggerProps extends NotificationCenterProps {
  /** Badge count; defaults to the number of unread items. */
  count?: number;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
}

export function NotificationTrigger({ count, isOpen, onOpenChange, className, ...panel }: NotificationTriggerProps) {
  const unread = count ?? panel.items.filter((n) => n.unread).length;
  return (
    <PopoverTrigger isOpen={isOpen} onOpenChange={onOpenChange}>
      <span className="relative inline-flex">
        <IconButton icon={RiNotification3Line} label={unread ? `Notifications, ${unread} unread` : "Notifications"} />
        {unread > 0 && (
          <span
            aria-hidden
            className="pointer-events-none absolute top-0.5 end-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-action-primary px-1 text-caption-1-medium leading-none text-text-button-primary [text-box:trim-both_cap_alphabetic]"
          >
            {unread > 99 ? "99+" : unread}
          </span>
        )}
      </span>
      <Popover placement="bottom end" aria-label={panel.title ?? "Notifications"} className="w-90 p-0">
        <NotificationCenter {...panel} className={cx("w-full rounded-none border-0 bg-transparent shadow-none", className)} />
      </Popover>
    </PopoverTrigger>
  );
}
