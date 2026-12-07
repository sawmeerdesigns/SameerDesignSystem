"use client";

import { useState, type ReactNode } from "react";
import { RiRefreshLine } from "@remixicon/react";
import { Button } from "@/components/base/buttons/button";
import { EmptyState } from "@/components/base/empty-state/empty-state";
import { FileUploadItem } from "@/components/base/file-upload/file-upload";
import { Toast, toast } from "@/components/base/toast/toast";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading-3-semibold text-text-primary">{title}</h2>
      {children}
    </section>
  );
}

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-label-3-medium text-text-tertiary">{label}</span>
      {children}
    </div>
  );
}

// The page's <Toaster /> is mounted by the Overlays & feedback gallery, so this only calls toast().
function fireToasts() {
  toast({ type: "info", message: "3 contacts imported from CSV", showProgress: true });
  setTimeout(() => toast({ type: "warning", message: "Northwind close date is in 2 days", showProgress: true }), 400);
  setTimeout(
    () =>
      toast({
        type: "success",
        message: "Deal moved to Won",
        action: { label: "Undo", onPress: () => toast({ type: "info", message: "Acme Corp renewal moved back to Negotiation" }) },
        duration: 8000,
        showProgress: true,
      }),
    800,
  );
}

const card = "flex w-[300px] items-center justify-center rounded-large border border-border-subtle bg-surface-primary px-6 py-8";

function UploadDemo() {
  const [progress, setProgress] = useState(64);
  const [failed, setFailed] = useState(true);
  return (
    <div className="flex w-[400px] flex-col gap-3">
      <Frame label="Uploading, cancel">
        <FileUploadItem
          name="Acme Corp – order form.pdf"
          size={2_936_000}
          status={progress < 100 ? "uploading" : "complete"}
          progress={progress}
          onCancel={() => setProgress(0)}
          onRemove={() => setProgress(0)}
        />
      </Frame>
      <div className="flex gap-2">
        <Button size="sm" variant="secondary" onPress={() => setProgress((p) => Math.min(100, p + 12))}>
          Advance upload
        </Button>
      </div>
      <Frame label="Complete, remove">
        <FileUploadItem name="Northwind pricing v3.xlsx" size={421_888} status="complete" onRemove={() => {}} />
      </Frame>
      <Frame label="Failed, retry">
        <FileUploadItem
          name="Call recording – Oct 9.m4a"
          size={18_400_000}
          status={failed ? "failed" : "complete"}
          error="Upload failed: connection lost"
          onRetry={() => setFailed(false)}
          onRemove={() => setFailed(true)}
        />
      </Frame>
    </div>
  );
}

export function NewStates2Gallery() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Toast: action, stacking, auto-dismiss">
        <p className="text-body-2-regular text-text-secondary">
          Fires three toasts. They stack newest on top; hover or focus the stack to expand it and pause every timer. Errors stay until closed
        </p>
        <div className="flex gap-3">
          <Button onPress={fireToasts}>Show toasts</Button>
          <Button variant="secondary" onPress={() => toast({ type: "error", title: "Sync failed", message: "Couldn't reach Gmail. Changes are saved locally" })}>
            Show error toast
          </Button>
        </div>
        <div className="flex flex-wrap items-start gap-6">
          <Frame label="With action">
            <Toast message="Deal moved to Won" action={{ label: "Undo", onPress: () => {} }} onClose={() => {}} />
          </Frame>
          <Frame label="Dismiss timer, loops every 6 s">
            <TimerToast />
          </Frame>
        </div>
      </Section>

      <Section title="Empty state: error and no access">
        <div className="flex flex-wrap gap-6">
          <div className={card}>
            <EmptyState
              variant="error"
              title="Couldn't load contacts"
              description="The connection timed out. Your contacts are safe; try again"
              action={
                <Button variant="secondary" leadingIcon={RiRefreshLine}>
                  Retry
                </Button>
              }
            />
          </div>
          <div className={card}>
            <EmptyState
              variant="no-access"
              title="You don't have access to this pipeline"
              description="Enterprise renewals is owned by Marcus Lee. Ask for access to see its deals"
              action={<Button>Request access</Button>}
            />
          </div>
        </div>
      </Section>

      <Section title="File upload item states">
        <UploadDemo />
      </Section>
    </div>
  );
}

/** A standalone toast whose timer restarts when it ends, to show the bar. */
function TimerToast() {
  const [run, setRun] = useState(0);
  return (
    <Toast
      key={run}
      title="Email sent"
      message="Follow-up to Dana Whitfield at Acme Corp"
      duration={6000}
      showProgress
      onClose={() => setRun((r) => r + 1)}
    />
  );
}

export default NewStates2Gallery;
