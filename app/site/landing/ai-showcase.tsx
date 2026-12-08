"use client";

import { RiAddLine, RiMailLine, RiPhoneLine } from "@remixicon/react";
import { useState } from "react";
import { ActivityTimeline } from "@/components/application/activity-timeline/activity-timeline";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { AiChatDemo } from "@/components/ai/ai-chat-demo";
import { ConversationHistory } from "@/components/ai/conversation-history";
import { Avatar, AVATAR_IMAGES } from "@/components/base/avatar/avatar";
import { Button } from "@/components/base/buttons/button";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

/* Fixed dates so server and client render the same thing */
const NOW = new Date(2026, 11, 7, 17, 0);

/** The people the assistant works for: a loose cluster above the heading. */
function AvatarCluster() {
  return (
    <div aria-hidden className="relative mx-auto mb-2 h-20 w-36">
      <Avatar name="Ava Chen" src={AVATAR_IMAGES[0]} size="lg" decorative className="absolute start-0 top-6 -rotate-6 shadow-white-2" />
      <Avatar name="Liam Patel" src={AVATAR_IMAGES[1]} size="xl" decorative className="absolute start-1/2 top-0 -translate-x-1/2 shadow-white-2 rtl:translate-x-1/2" />
      <Avatar name="Mia Rossi" src={AVATAR_IMAGES[3]} size="lg" decorative className="absolute end-0 top-5 rotate-6 shadow-white-2" />
      <Avatar name="Zara Khan" src={AVATAR_IMAGES[4]} size="md" decorative className="absolute start-1/2 bottom-0 ms-4 shadow-white-2" />
    </div>
  );
}

export function AiShowcase() {
  const [active, setActive] = useState("r1");
  return (
    <section aria-labelledby="ai-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="ai-title"
          above={<AvatarCluster />}
          title="An assistant that reads the deal first"
          actions={
            <a href="/components/ai-ai-chat-interactive" className={linkButton.secondary}>
              See the AI chat
            </a>
          }
        >
          31 AI components: history, the composer, streamed answers, agent steps and numbered sources. Ask the panel below a question; it runs a
          scripted answer, no model needed.
        </SectionIntro>

        <div className="mt-14 rounded-3xl border border-border-subtle bg-surface-raised p-2 shadow-white-1">
          <div className="grid gap-2 lg:grid-cols-[15rem_minmax(0,1fr)_19rem]">
            <div className="hidden flex-col gap-2 rounded-2xl bg-surface-secondary dark:bg-surface-primary p-2 lg:flex">
              <Button variant="secondary" leadingIcon={RiAddLine} className="justify-start">
                New chat
              </Button>
              <ConversationHistory
                pinned={[{ id: "p1", title: "Q4 pipeline review" }]}
                recent={[
                  { id: "r1", title: "Northwind renewal" },
                  { id: "r2", title: "Prep for Brightline QBR" },
                  { id: "r3", title: "Deals gone quiet" },
                  { id: "r4", title: "Halden pricing email" },
                ]}
                activeId={active}
                onSelect={setActive}
              />
              <div className="flex-1" />
              <div className="flex items-center gap-2 rounded-default bg-surface-raised p-2">
                <Avatar name="Ava Chen" src={AVATAR_IMAGES[0]} size="sm" decorative />
                <div className="min-w-0">
                  <p className="truncate text-label-2-medium text-text-primary">Ava Chen</p>
                  <p className="truncate text-caption-1-medium text-text-tertiary">Northwind sales</p>
                </div>
              </div>
            </div>

            {/* SuggestedPrompts picks its columns by viewport, not container; stack them in this panel */}
            <AiChatDemo className="h-160 border-0 bg-surface-secondary dark:bg-surface-primary [&_ul.grid]:grid-cols-1" />

            {/* The deal is scenery: static and hidden from assistive tech (RecordHeader renders its own h1) */}
            <div inert aria-hidden className="hidden flex-col gap-2 rounded-2xl bg-surface-secondary dark:bg-surface-primary p-2 lg:flex">
              <RecordHeader headingLevel={2}
                name="Platform renewal"
                subtitle="Northwind Traders"
                owner="Ava Chen"
                ownerAvatar={AVATAR_IMAGES[0]}
                stage={{ label: "Negotiation", color: "brand" }}
                value="$186,000"
                fields={[
                  { label: "Close date", value: "18 Dec 2026" },
                  { label: "Probability", value: "60%" },
                ]}
                actions={
                  <>
                    <Button variant="secondary" size="sm" leadingIcon={RiMailLine}>
                      Email
                    </Button>
                    <Button variant="secondary" size="sm" leadingIcon={RiPhoneLine}>
                      Call
                    </Button>
                  </>
                }
              />
              <div className="flex-1 overflow-hidden rounded-large border border-border-subtle bg-surface-primary p-4">
                <ActivityTimeline
                  now={NOW}
                  activities={[
                    { id: "a1", type: "call", title: "Call with Grace Lin", actor: "Ava Chen", at: new Date(2026, 11, 7, 11, 5), body: "Wants a 3-year term for 8% off" },
                    { id: "a2", type: "email", title: "Sent revised proposal", actor: "Ava Chen", at: new Date(2026, 11, 7, 9, 20) },
                    { id: "a3", type: "stage", title: "Moved to Negotiation", actor: "Ava Chen", at: new Date(2026, 11, 4, 16, 40) },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
