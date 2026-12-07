"use client";

import { RiMailLine, RiPhoneLine } from "@remixicon/react";
import { ActivityTimeline } from "@/components/application/activity-timeline/activity-timeline";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { AiChatDemo } from "@/components/ai/ai-chat-demo";
import { AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

/* Fixed dates so server and client render the same thing */
const NOW = new Date(2026, 11, 7, 17, 0);

export function AiShowcase() {
  return (
    <section aria-labelledby="ai-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="ai-title"
          title="An assistant that reads the deal first"
          actions={
            <a href="/components/ai-ai-chat-interactive" className={linkButton.primary}>
              See the AI chat
            </a>
          }
        >
          31 AI components: the composer, streamed answers, agent steps, numbered sources and proposed changes you approve. Ask the panel below
          a question; it runs a scripted answer, no model needed.
        </SectionIntro>

        <div className="mt-14 rounded-2xl border border-border-subtle bg-surface-secondary p-2 shadow-white-2 md:p-3">
          <div className="grid gap-2 md:gap-3 lg:grid-cols-[minmax(0,1fr)_24rem]">
            {/* The deal is scenery: static and hidden from assistive tech (RecordHeader renders its own h1) */}
            <div inert aria-hidden className="hidden flex-col gap-3 lg:flex">
              <RecordHeader
                name="Platform renewal"
                subtitle="Northwind Traders"
                owner="Ava Chen"
                ownerAvatar={AVATAR_IMAGES[0]}
                stage={{ label: "Negotiation", color: "brand" }}
                value="$186,000"
                fields={[
                  { label: "Close date", value: "18 Dec 2026" },
                  { label: "Probability", value: "60%" },
                  { label: "Primary contact", value: "Grace Lin" },
                  { label: "Source", value: "Renewal" },
                ]}
                actions={
                  <>
                    <Button variant="secondary" leadingIcon={RiMailLine}>
                      Email
                    </Button>
                    <Button leadingIcon={RiPhoneLine}>Log call</Button>
                  </>
                }
              />
              <div className="flex-1 rounded-large border border-border-subtle bg-surface-primary p-5">
                <ActivityTimeline
                  now={NOW}
                  activities={[
                    { id: "a1", type: "call", title: "Call with Grace Lin", actor: "Ava Chen", at: new Date(2026, 11, 7, 11, 5), body: "Procurement wants a 3-year term for 8% off" },
                    { id: "a2", type: "email", title: "Sent revised proposal", actor: "Ava Chen", at: new Date(2026, 11, 7, 9, 20) },
                    { id: "a3", type: "stage", title: "Moved to Negotiation", actor: "Ava Chen", at: new Date(2026, 11, 4, 16, 40) },
                    { id: "a4", type: "meeting", title: "Security review", actor: "Liam Patel", at: new Date(2026, 11, 3, 14, 0), body: "SSO and audit log confirmed" },
                  ]}
                />
              </div>
            </div>
            {/* SuggestedPrompts picks its columns by viewport, not container; stack them in this narrow panel */}
            <AiChatDemo className="h-150 lg:h-full lg:min-h-150 [&_ul.grid]:grid-cols-1" />
          </div>
        </div>
      </div>
    </section>
  );
}
