"use client";

import { useEffect, useState, type ReactNode } from "react";
// react-aria is react-aria-components' own dependency (same instance); its portal context lets open overlays render inside the frame.
import { UNSAFE_PortalProvider } from "react-aria";
import { RiArrowRightLine, RiStackLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Alert } from "@/components/base/alert/alert";
import { BottomSheetContent } from "@/components/base/bottom-sheet/bottom-sheet";
import { DrawerContent } from "@/components/base/drawer/drawer";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { ModalContent } from "@/components/base/modal/modal";
import { Popover, PopoverTrigger } from "@/components/base/popover/popover";
import { Progress } from "@/components/base/progress/progress";
import { SkeletonRow } from "@/components/base/skeleton/skeleton";
import { Spinner } from "@/components/base/spinner/spinner";
import { Toast } from "@/components/base/toast/toast";
import { Tooltip } from "@/components/base/tooltip/tooltip";
import type { AnatomyRegistry } from "./types";

const noop = () => {};

/** Portals open popovers and tooltips into this box instead of <body>, so they show (and can be targeted) inside the frame. */
function InFrame({ children, className }: { children: ReactNode; className?: string }) {
  const [el, setEl] = useState<HTMLDivElement | null>(null);
  // The overlay settles its position after mount; growing 1px then makes the frame's ResizeObserver re-measure the markers.
  // ponytail: fixed 300ms wait, raise it if markers land on a stale position.
  const [settled, setSettled] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <>
      <div ref={setEl} className={className}>
        {el && <UNSAFE_PortalProvider getContainer={() => el}>{children}</UNSAFE_PortalProvider>}
      </div>
      {settled && <div className="h-px" />}
    </>
  );
}

/** Anatomy specs for the "overlays-feedback" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "overlays-feedback-modal": {
    example: (
      <ModalContent type="warning" icon title="Mark deal as lost?" cancelLabel="Keep open" confirmLabel="Mark as lost">
        Northwind expansion ($48,000) will leave the Q3 forecast.
      </ModalContent>
    ),
    parts: [
      { name: "Card", description: "332px raised card over a scrim", token: "w-[332px] rounded-large bg-surface-raised p-4 shadow-white-4", target: "[role=dialog]" },
      { name: "Status icon", description: "Optional 24px glyph set by type: delete, info or warning", token: "size-6 text-icon-warning", target: "[role=dialog] > div:first-child" },
      { name: "Title", description: "Names the decision as a question or outcome", token: "text-heading-4-semibold text-text-primary", target: "[role=dialog] h2" },
      { name: "Close", description: "28px round button. Escape and scrim press also close", token: "size-7 rounded-full text-icon-primary", target: "[aria-label=Close]" },
      { name: "Body", description: "What happens and what it affects", token: "text-body-2-regular text-text-secondary", target: "[role=dialog] > div:nth-child(3)" },
      { name: "Cancel", description: "Optional text action. Omit for single-action modals", token: "text-body-2-regular text-text-secondary", target: "[role=dialog] > div:last-child > button:first-child" },
      { name: "Confirm", description: "Names the action. Primary, or destructive for deletes", token: "Button variant=primary size=md", target: "[role=dialog] > div:last-child > button:last-child" },
    ],
  },

  "overlays-feedback-drawer": {
    example: (
      <div className="h-72 overflow-hidden rounded-large border border-border-subtle">
        <DrawerContent title="Acme Corp renewal" footer={<Button size="sm">Save</Button>}>
          <p className="tabular-nums">$48,000 · Negotiation · closes Oct 30</p>
          <p className="text-text-secondary">Owner Grace Lin. Last contacted 3 days ago.</p>
        </DrawerContent>
      </div>
    ),
    parts: [
      { name: "Panel", description: "400px full-height panel on the start or end edge", token: "w-[400px] bg-surface-raised", target: "[role=dialog]" },
      { name: "Title", description: "Truncates to one line", token: "text-heading-3-semibold text-text-primary", target: "[role=dialog] h2" },
      { name: "Close", description: "40px round button. Escape and scrim press also close", token: "size-10 rounded-full text-icon-primary", target: "[aria-label=Close]" },
      { name: "Content", description: "Scrolls on its own, 12px between blocks", token: "p-4 gap-3 text-body-2-regular text-text-primary", target: "[role=dialog] > div:nth-child(2)" },
      { name: "Footer", description: "Optional. End-aligned actions over a top rule", token: "border-t border-border-default gap-3", target: "[role=dialog] > div:last-child" },
    ],
  },

  "overlays-feedback-bottom-sheet": {
    example: (
      <div className="w-[375px]">
        <BottomSheetContent
          title="Move deal"
          description="Choose the next stage for Acme Corp renewal"
          actions={
            <>
              <Button size="lg">Negotiation</Button>
              <Button size="lg" variant="secondary">Closed lost</Button>
            </>
          }
        />
      </div>
    ),
    parts: [
      { name: "Sheet", description: "Phone version of a modal, anchored to the bottom edge", token: "rounded-t-large bg-surface-raised px-5 pt-3 pb-6 shadow-white-4", target: "[role=dialog]" },
      { name: "Grabber", description: "Decorative handle. Swipe to dismiss is not built", token: "h-1 w-10 rounded-full bg-border-strong", target: "[role=dialog] > div:first-child" },
      { name: "Title", description: "Names the task", token: "text-heading-4-semibold text-text-primary", target: "[role=dialog] h2" },
      { name: "Description", description: "Optional supporting line", token: "text-body-2-regular text-text-secondary", target: "[role=dialog] > p" },
      { name: "Actions", description: "Up to three full-width large buttons, 8px apart", token: "flex-col gap-2 · Button size=lg", target: "[role=dialog] > div:last-child" },
    ],
  },

  "overlays-feedback-popover": {
    example: (
      <InFrame className="relative h-40 w-80">
        <PopoverTrigger defaultOpen>
          <Button variant="secondary">Deal notes</Button>
          <Popover aria-label="Deal notes" isNonModal>
            Last contacted 3 days ago by Grace Lin. Next step: send the revised quote before Friday.
          </Popover>
        </PopoverTrigger>
      </InFrame>
    ),
    parts: [
      { name: "Trigger", description: "Any pressable. Focus returns here on close", token: "Button", target: "button[aria-expanded]" },
      { name: "Panel", description: "280px, 8px from the trigger. Content is a free slot; give it an aria-label when it has no heading", token: "w-70 rounded-default border-border-default bg-surface-raised p-3 text-body-2-regular shadow-white-3", target: "[data-placement]" },
    ],
  },

  "overlays-feedback-tooltip": {
    example: (
      <InFrame className="relative flex h-28 w-80 items-end justify-center">
        <Tooltip content="Deals in Proposal and later, weighted by stage probability" defaultOpen>
          <Button variant="secondary">Forecast</Button>
        </Tooltip>
      </InFrame>
    ),
    parts: [
      { name: "Trigger", description: "Focusable control. Opens on hover after 400ms, on focus at once", token: "Button", target: "button[aria-describedby]" },
      { name: "Tooltip", description: "Short supplementary text, wraps at 240px. Never essential content", token: "max-w-60 rounded-default border-border-default bg-surface-raised px-1 py-0.5 text-body-3-regular shadow-white-2", target: "[role=tooltip]" },
    ],
    note: "No arrow in V0.1. Icon-only triggers still need their own aria-label.",
  },

  "overlays-feedback-toast": {
    example: (
      <Toast type="success" title="Deal saved" message="Acme Corp renewal moved to Negotiation" action={{ label: "Undo", onPress: noop }} onClose={noop} />
    ),
    parts: [
      { name: "Card", description: "360px card, border and shadow tinted by type", token: "w-[360px] rounded-default border-status-success-border bg-surface-raised px-3 py-2 shadow-success-3", target: "[role=status]" },
      { name: "Type icon", description: "20px glyph for success, warning, error or info", token: "size-5 text-status-success-icon", target: "[role=status] > svg" },
      { name: "Title", description: "Optional, names what happened", token: "text-label-2-medium text-text-primary", target: "[role=status] > div > p:first-child" },
      { name: "Message", description: "One line of detail", token: "text-body-2-regular text-text-primary", target: "[role=status] > div > p:last-child" },
      { name: "Action", description: "Optional text action such as Undo; closes the toast", token: "text-label-2-medium text-text-brand", target: "[role=status] > button:not([aria-label])" },
      { name: "Close", description: "Dismisses. Timer pauses on hover and focus", token: "size-5 text-icon-primary", target: "[aria-label='Dismiss notification']" },
    ],
  },

  "overlays-feedback-alert-banner": {
    example: (
      <div className="w-[380px]">
        <Alert tone="warning" title="Deals going stale" onClose={noop}>
          8 deals in Proposal have had no activity for 14 days
        </Alert>
      </div>
    ),
    parts: [
      { name: "Banner", description: "Inline, persistent. Tone sets surface, border, icon and title", token: "rounded-default border px-3 py-2 bg-status-warning-surface border-status-warning-border", target: "[role=alert]" },
      { name: "Tone icon", description: "20px glyph for the tone", token: "size-5 text-status-warning-icon", target: "[role=alert] > svg" },
      { name: "Title", description: "Optional, names the status", token: "text-label-1-medium text-status-warning-text", target: "[role=alert] > div > p" },
      { name: "Message", description: "Required. What it means for the person", token: "text-body-3-regular text-text-secondary", target: "[role=alert] > div > div" },
      { name: "Close", description: "Optional, shown when onClose is set", token: "size-10 rounded-full text-icon-primary", target: "[aria-label=Dismiss]" },
    ],
  },

  "overlays-feedback-alert-card": {
    example: (
      <Alert variant="card" tone="info" title="Import in progress" link={{ label: "View import", href: "#" }}>
        1,248 of 2,400 contacts imported from contacts.csv
      </Alert>
    ),
    parts: [
      { name: "Card", description: "340px elevated card, tinted by tone", token: "w-[340px] rounded-large border p-3 bg-status-info-surface shadow-info-1", target: "[role=status]" },
      { name: "Tone icon", description: "20px glyph beside the title", token: "size-5 text-status-info-icon", target: "[role=status] svg" },
      { name: "Title", description: "Names the status", token: "text-label-1-medium text-status-info-text", target: "[role=status] p" },
      { name: "Message", description: "Required, 4px under the title", token: "text-body-3-regular text-text-secondary", target: "[role=status] > div > div:last-child" },
      { name: "Link", description: "Optional next step, 12px below, with a trailing arrow", token: "text-label-2-medium text-status-info-text", target: "[role=status] a" },
    ],
  },

  "overlays-feedback-progress": {
    example: (
      <div className="w-[354px]">
        <Progress value={60} aria-label="Importing contacts.csv" />
      </div>
    ),
    parts: [
      { name: "Track and fill", description: "8px pill. The fill slides in from the start as the value rises", token: "h-2 rounded-full border-border-default bg-surface-raised · bg-action-primary", target: "[role=progressbar] > div" },
      { name: "Percentage", description: "Optional, 8px after the track", token: "text-label-2-medium text-text-primary tabular-nums", target: "[role=progressbar] > span" },
    ],
    note: "For known, measurable progress only. Unknown duration uses Spinner; inline waits use Loading dots.",
  },

  "overlays-feedback-spinner": {
    example: (
      <div className="flex items-center gap-10">
        <span data-anatomy="arc" className="inline-flex">
          <Spinner size="lg" />
        </span>
        <span data-anatomy="spoke" className="inline-flex">
          <Spinner size="lg" variant="spoke" />
        </span>
      </div>
    ),
    parts: [
      { name: "Arc", description: "Default. Smooth spin, about 1s per turn. 16, 24 or 48px", token: "RiLoader4Line · animate-spin text-icon-secondary", target: "[data-anatomy=arc]" },
      { name: "Spoke", description: "Six fading spokes stepping counter-clockwise", token: "steps(6) reverse · text-icon-secondary", target: "[data-anatomy=spoke]" },
    ],
    note: "Announces Loading by default; pass label={null} when the parent already says it is busy.",
  },

  "overlays-feedback-loading-dots": {
    example: <LoadingDots label="Assistant is typing" />,
    parts: [
      { name: "Box", description: "24×8 inline status, announces its label", token: "h-2 w-6 gap-1.5 text-icon-secondary", target: "[role=status]" },
      { name: "Dot", description: "4px dot, pulsing 160ms after the one before. Still under reduced motion", token: "size-1 rounded-full bg-current animate-pulse", target: "[role=status] > span:nth-child(2)" },
    ],
  },

  "overlays-feedback-skeleton": {
    example: (
      <div className="w-80">
        <SkeletonRow />
      </div>
    ),
    parts: [
      { name: "Circle", description: "Stands in for an avatar, sized like Avatar", token: "size-10 rounded-full bg-surface-secondary", target: "[role=status] > div:first-of-type" },
      { name: "Title line", description: "Shorter than the real text so it reads as a title", token: "h-3.5 w-2/5 rounded-default", target: "[role=status] > div:last-child > div:first-child" },
      { name: "Meta line", description: "Secondary detail placeholder", token: "h-3 w-3/5 rounded-default", target: "[role=status] > div:last-child > div:last-child" },
    ],
    note: "Blocks shimmer on a 1.5s loop (static under reduced motion). The wrapper is one Loading status with aria-busy.",
  },

  "overlays-feedback-empty-state": {
    example: (
      <EmptyState
        icon={RiStackLine}
        title="No deals in this stage"
        description="Move a deal here from Qualified, or create one"
        action={<Button trailingIcon={RiArrowRightLine}>Create deal</Button>}
      />
    ),
    parts: [
      { name: "Icon", description: "Optional 24px glyph", token: "size-6 text-icon-secondary", target: "svg" },
      { name: "Title", description: "The only required part. Says why nothing is here", token: "text-label-1-medium text-text-primary", target: "p" },
      { name: "Description", description: "Optional, 4px under the title", token: "text-body-2-regular text-text-secondary", target: "p + p" },
      { name: "Action", description: "Optional next step, 12px below", token: "Button size=md", target: "button" },
    ],
  },
};
