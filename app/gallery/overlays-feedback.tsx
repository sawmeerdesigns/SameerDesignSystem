"use client";

import type { ReactNode } from "react";
import { RiArrowRightLine, RiSearchLine, RiStackLine, RiTimeLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { Alert, type AlertTone } from "@/components/base/alert/alert";
import { BottomSheet, BottomSheetContent, BottomSheetTrigger } from "@/components/base/bottom-sheet/bottom-sheet";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/base/drawer/drawer";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { Modal, ModalContent, ModalTrigger, type ModalType } from "@/components/base/modal/modal";
import { Popover, PopoverTrigger } from "@/components/base/popover/popover";
import { Progress } from "@/components/base/progress/progress";
import { Skeleton, SkeletonBlock } from "@/components/base/skeleton/skeleton";
import { Spinner } from "@/components/base/spinner/spinner";
import { Toast, Toaster, toast, type ToastType } from "@/components/base/toast/toast";
import { Tooltip } from "@/components/base/tooltip/tooltip";

const TONES: AlertTone[] = ["success", "warning", "error", "info"];
const MODAL_COPY: Record<ModalType, { title: string; body: string; confirm: string; cancel: string }> = {
  confirmation: {
    title: "Delete Acme Corp renewal?",
    body: "The deal and its 6 activities will be removed. This can't be undone.",
    confirm: "Delete",
    cancel: "Cancel",
  },
  information: {
    title: "Pipeline stages changed",
    body: "Jordan Lee moved 3 deals from Proposal to Negotiation.",
    confirm: "Review deals",
    cancel: "Close",
  },
  warning: {
    title: "Mark deal as lost?",
    body: "Northwind expansion ($48,000) will leave the Q3 forecast.",
    confirm: "Mark as lost",
    cancel: "Keep open",
  },
};
const MODAL_TYPES = Object.keys(MODAL_COPY) as ModalType[];

const TOAST_COPY: Record<ToastType, { title: string; message: string }> = {
  success: { title: "Deal saved", message: "Acme Corp renewal moved to Negotiation" },
  warning: { title: "Sync delayed", message: "Gmail sync is 15 minutes behind" },
  error: { title: "Import failed", message: "Row 42 in contacts.csv has no email" },
  info: { title: "Report ready", message: "Q3 pipeline report is ready to download" },
};

const ALERT_COPY: Record<AlertTone, { title: string; message: string; link: string }> = {
  success: { title: "Quota reached", message: "Maya Chen closed $120,000 this quarter, 100% of quota", link: "View deals" },
  warning: { title: "Deals going stale", message: "8 deals in Proposal have had no activity for 14 days", link: "Review deals" },
  error: { title: "Payment failed", message: "The card on file for your workspace was declined", link: "Update billing" },
  info: { title: "Import in progress", message: "1,248 of 2,400 contacts imported from contacts.csv", link: "View import" },
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Row({ children }: { children: ReactNode }) {
  return <div className="flex flex-wrap items-start gap-6">{children}</div>;
}

export default function OverlaysFeedbackGallery() {
  return (
    <div className="flex flex-col gap-12">
      <Toaster />

      <Section title="Modal">
        <Row>
          {MODAL_TYPES.flatMap((type) => {
            const copy = MODAL_COPY[type];
            return [
              <ModalContent key={`${type}-dual`} type={type} icon title={copy.title} cancelLabel={copy.cancel} confirmLabel={copy.confirm}>
                {copy.body}
              </ModalContent>,
              <ModalContent key={`${type}-single`} type={type} title={copy.title} confirmLabel={copy.confirm}>
                {copy.body}
              </ModalContent>,
            ];
          })}
        </Row>
        <ModalTrigger>
          <Button variant="secondary">Open modal</Button>
          <Modal type="warning" icon title="Discard changes?" cancelLabel="Cancel" confirmLabel="Discard" confirmVariant="destructive">
            Unsaved edits to this deal will be lost.
          </Modal>
        </ModalTrigger>
      </Section>

      <Section title="Drawer">
        <Row>
          <div className="h-80 overflow-hidden rounded-large border border-border-subtle">
            <DrawerContent title="Acme Corp renewal" aria-label="Deal details">
              <p className="tabular-nums">$48,000 · Negotiation · closes Oct 30</p>
              <p className="text-text-secondary">Owner Jordan Lee. Last contacted 3 days ago.</p>
            </DrawerContent>
          </div>
          <div className="h-80 overflow-hidden rounded-large border border-border-subtle">
            <DrawerContent title="Edit contact" footer={<Button size="sm">Save</Button>}>
              <p>Maya Chen, Head of Operations at Northwind</p>
            </DrawerContent>
          </div>
        </Row>
        <Row>
          <DrawerTrigger>
            <Button variant="secondary">Open drawer (end)</Button>
            <Drawer title="Edit contact" footer={<Button>Save</Button>}>
              <p>Maya Chen, Head of Operations at Northwind</p>
            </Drawer>
          </DrawerTrigger>
          <DrawerTrigger>
            <Button variant="secondary">Open drawer (start)</Button>
            <Drawer side="start" title="Filters">
              <p className="text-text-secondary">Stage, owner and close date</p>
            </Drawer>
          </DrawerTrigger>
        </Row>
      </Section>

      <Section title="Bottom sheet">
        <Row>
          <div className="w-[375px]">
            <BottomSheetContent title="Log a call" description="Add a note to Acme Corp renewal" actions={<Button size="lg">Log call</Button>} />
          </div>
          <div className="w-[375px]">
            <BottomSheetContent
              title="Move deal"
              description="Choose the next stage for Acme Corp renewal"
              actions={
                <>
                  <Button size="lg">Negotiation</Button>
                  <Button size="lg">Closed won</Button>
                  <Button size="lg">Closed lost</Button>
                </>
              }
            />
          </div>
        </Row>
        <BottomSheetTrigger>
          <Button variant="secondary">Open bottom sheet</Button>
          <BottomSheet
            title="Log a call"
            description="Add a note to Acme Corp renewal"
            actions={({ close }) => (
              <Button size="lg" onPress={close}>
                Log call
              </Button>
            )}
          />
        </BottomSheetTrigger>
      </Section>

      <Section title="Popover">
        <PopoverTrigger>
          <Button variant="secondary">Deal notes</Button>
          <Popover aria-label="Deal notes">
            Last contacted 3 days ago by Jordan Lee. Next step: send the revised quote before Friday.
          </Popover>
        </PopoverTrigger>
      </Section>

      <Section title="Tooltip">
        <Row>
          <Tooltip content="Weighted forecast: deals in Proposal and later, multiplied by stage probability">
            <Button variant="secondary">Forecast</Button>
          </Tooltip>
          <Tooltip content="Archive deal" placement="bottom">
            <Button variant="ghost">Archive</Button>
          </Tooltip>
        </Row>
      </Section>

      <Section title="Toast">
        <div className="flex flex-col gap-4">
          {TONES.map((type) => (
            <Toast key={type} type={type} title={TOAST_COPY[type].title} message={TOAST_COPY[type].message} onClose={() => {}} />
          ))}
          <Toast type="info" message="3 contacts merged" />
        </div>
        <Row>
          {TONES.map((type) => (
            <Button key={type} variant="secondary" size="sm" onPress={() => toast({ type, ...TOAST_COPY[type] })}>
              Show {type}
            </Button>
          ))}
        </Row>
      </Section>

      <Section title="Alert — banner">
        <div className="flex max-w-[380px] flex-col gap-4">
          {TONES.map((tone) => (
            <Alert key={tone} tone={tone} title={ALERT_COPY[tone].title} onClose={() => {}}>
              {ALERT_COPY[tone].message}
            </Alert>
          ))}
          <Alert tone="info" title="Search index rebuilding" leadingIcon={RiSearchLine} trailingIcon={RiTimeLine} onClose={() => {}}>
            Results may miss deals created in the last 10 minutes
          </Alert>
          <Alert tone="info">Deals in Closed won are read-only</Alert>
        </div>
      </Section>

      <Section title="Alert — card">
        <Row>
          {TONES.map((tone) => (
            <Alert key={tone} variant="card" tone={tone} title={ALERT_COPY[tone].title} link={{ label: ALERT_COPY[tone].link, href: "#" }}>
              {ALERT_COPY[tone].message}
            </Alert>
          ))}
        </Row>
      </Section>

      <Section title="Progress">
        <div className="flex w-full max-w-[354px] flex-col gap-4">
          <Progress value={0} aria-label="Importing contacts.csv" />
          <Progress value={60} aria-label="Importing contacts.csv" />
          <Progress value={100} aria-label="Importing contacts.csv" />
          <Progress value={60} showLabel={false} aria-label="Importing contacts.csv" />
        </div>
      </Section>

      <Section title="Spinner">
        <Row>
          {(["sm", "md", "lg"] as const).map((size) => (
            <Spinner key={`arc-${size}`} size={size} />
          ))}
          {(["sm", "md", "lg"] as const).map((size) => (
            <Spinner key={`spoke-${size}`} size={size} variant="spoke" />
          ))}
        </Row>
      </Section>

      <Section title="Loading dots">
        <LoadingDots label="Assistant is typing" />
      </Section>

      <Section title="Skeleton">
        <div className="flex w-80 flex-col gap-6">
          <Skeleton />
          <div className="flex items-center gap-3">
            <SkeletonBlock className="size-10 shrink-0 rounded-full" />
            <Skeleton lines={2} />
          </div>
        </div>
      </Section>

      <Section title="Empty state">
        <Row>
          <EmptyState
            icon={RiStackLine}
            title="No deals in this stage"
            description="Move a deal here from Qualified, or create one"
            action={
              <Button trailingIcon={RiArrowRightLine}>
                Create deal
              </Button>
            }
          />
          <EmptyState title="No activity logged yet" />
          <EmptyState icon={RiSearchLine} title="No contacts match “Acme”" description="Try a name, company or email" />
        </Row>
      </Section>
    </div>
  );
}
