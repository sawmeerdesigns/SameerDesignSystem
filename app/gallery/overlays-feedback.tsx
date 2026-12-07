"use client";

import type { ReactNode } from "react";
import { RiArrowRightLine, RiInboxLine, RiSearchLine } from "@remixicon/react";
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
const MODAL_TYPES: ModalType[] = ["confirmation", "information", "warning"];
const BODY = "This can't be undone. Any instances will lose their connection.";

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
          {MODAL_TYPES.flatMap((type) => [
            <ModalContent key={`${type}-dual`} type={type} icon title="Delete this component?" cancelLabel="Cancel" confirmLabel="Delete">
              {BODY}
            </ModalContent>,
            <ModalContent key={`${type}-single`} type={type} title="Delete this component?" confirmLabel="Delete">
              {BODY}
            </ModalContent>,
          ])}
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
            <DrawerContent title="Panel title" aria-label="Static drawer">
              Drawer content goes here.
            </DrawerContent>
          </div>
          <div className="h-80 overflow-hidden rounded-large border border-border-subtle">
            <DrawerContent title="Panel title" footer={<Button size="sm">Save</Button>}>
              With footer.
            </DrawerContent>
          </div>
        </Row>
        <Row>
          <DrawerTrigger>
            <Button variant="secondary">Open drawer (end)</Button>
            <Drawer title="Edit contact" footer={<Button>Save</Button>}>
              Drawer content goes here.
            </Drawer>
          </DrawerTrigger>
          <DrawerTrigger>
            <Button variant="secondary">Open drawer (start)</Button>
            <Drawer side="start" title="Filters">
              Drawer content goes here.
            </Drawer>
          </DrawerTrigger>
        </Row>
      </Section>

      <Section title="Bottom Sheet">
        <Row>
          <div className="w-[375px]">
            <BottomSheetContent title="Sheet title" description="Supporting text for the sheet." actions={<Button size="lg">Confirm</Button>} />
          </div>
          <div className="w-[375px]">
            <BottomSheetContent
              title="Sheet title"
              description="On phone, this presents the same content a Modal shows on larger screens."
              actions={
                <>
                  <Button size="lg">Confirm</Button>
                  <Button size="lg">Option two</Button>
                  <Button size="lg">Option three</Button>
                </>
              }
            />
          </div>
        </Row>
        <BottomSheetTrigger>
          <Button variant="secondary">Open bottom sheet</Button>
          <BottomSheet
            title="Sheet title"
            description="Supporting text for the sheet."
            actions={({ close }) => (
              <Button size="lg" onPress={close}>
                Confirm
              </Button>
            )}
          />
        </BottomSheetTrigger>
      </Section>

      <Section title="Popover">
        <PopoverTrigger>
          <Button variant="secondary">Open popover</Button>
          <Popover aria-label="Example popover">
            Arbitrary content can go here, including multiple lines of text or nested interactive elements.
          </Popover>
        </PopoverTrigger>
      </Section>

      <Section title="Tooltip">
        <Row>
          <Tooltip content="This tooltip demonstrates how longer explanatory content wraps within a bounded width.">
            <Button variant="secondary">Hover or focus me</Button>
          </Tooltip>
          <Tooltip content="Short hint" placement="bottom">
            <Button variant="ghost">Bottom placement</Button>
          </Tooltip>
        </Row>
      </Section>

      <Section title="Toast">
        <div className="flex flex-col gap-4">
          {(["success", "warning", "error", "info"] as ToastType[]).map((type) => (
            <Toast key={type} type={type} title="Saved" message="Your changes have been saved successfully." onClose={() => {}} />
          ))}
          <Toast type="info" message="No title, no close." />
        </div>
        <Row>
          {(["success", "warning", "error", "info"] as ToastType[]).map((type) => (
            <Button key={type} variant="secondary" size="sm" onPress={() => toast({ type, title: "Saved", message: `A ${type} toast.` })}>
              Show {type}
            </Button>
          ))}
        </Row>
      </Section>

      <Section title="Alert — Banner">
        <div className="flex max-w-[380px] flex-col gap-4">
          {TONES.map((tone) => (
            <Alert key={tone} tone={tone} title="Alert title" onClose={() => {}}>
              Your changes have been saved successfully.
            </Alert>
          ))}
          <Alert tone="success" title="Alert title" leadingIcon={RiSearchLine} trailingIcon={RiSearchLine} onClose={() => {}}>
            Leading + trailing icon shown.
          </Alert>
          <Alert tone="info">Message only, no title or close.</Alert>
        </div>
      </Section>

      <Section title="Alert — Card">
        <Row>
          {TONES.map((tone) => (
            <Alert key={tone} variant="card" tone={tone} title="Alert title" link={{ label: "Learn more", href: "#" }}>
              Your changes have been saved successfully.
            </Alert>
          ))}
        </Row>
      </Section>

      <Section title="Progress">
        <div className="flex w-full max-w-[354px] flex-col gap-4">
          <Progress value={0} aria-label="Not started" />
          <Progress value={60} aria-label="Upload" />
          <Progress value={100} aria-label="Done" />
          <Progress value={60} showLabel={false} aria-label="Upload, no label" />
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

      <Section title="Loading Dots">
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

      <Section title="Empty State">
        <Row>
          <EmptyState
            icon={RiSearchLine}
            title="No content available"
            description="Add supporting information here."
            action={
              <Button trailingIcon={RiArrowRightLine}>
                Action
              </Button>
            }
          />
          <EmptyState title="Title only" />
          <EmptyState icon={RiInboxLine} title="No deals yet" description="Deals you create will show up here." />
        </Row>
      </Section>
    </div>
  );
}
