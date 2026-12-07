"use client";

import { useState } from "react";
import type { Key } from "react-aria-components";
import { AgentThinking } from "@/components/ai/agent-thinking";
import { ContextChip } from "@/components/ai/context-chip";
import { PromptInput } from "@/components/ai/prompt-input";
import { SegmentedControl } from "@/components/base/segmented-control/segmented-control";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

const STATES = [
  { id: "idle", label: "Idle" },
  { id: "typed", label: "Typed" },
  { id: "working", label: "Working" },
  { id: "listening", label: "Listening" },
];

const QUESTION = "Which deals over $100,000 have gone quiet this month?";

/** One component, big: the composer, switched between its real states. */
export function Spotlight() {
  const [state, setState] = useState<Key>("working");
  const [value, setValue] = useState(QUESTION);
  const shown = state === "idle" ? "" : value;

  return (
    <section aria-labelledby="spotlight-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="spotlight-title"
          title="A composer that shows it is working"
          actions={
            <a href="/components/ai-prompt-input" className={linkButton.primary}>
              Get the component
            </a>
          }
        >
          While the assistant answers, a short gold segment travels the composer&apos;s border and Send becomes Stop. It stays still under reduced
          motion.
        </SectionIntro>
        <div className="mt-10 flex justify-center">
          <SegmentedControl aria-label="Composer state" items={STATES} selectedKey={state} onSelectionChange={setState} />
        </div>
        <div className="mx-auto mt-10 flex max-w-200 flex-col gap-3">
          <div className="flex h-6 items-center ps-2">{state === "working" && <AgentThinking label="Searching deals" tone="ai" />}</div>
          <PromptInput
            value={shown}
            onChange={(v) => {
              setValue(v);
              if (state === "idle") setState("typed");
            }}
            onSubmit={() => setState("working")}
            onStop={() => setState("typed")}
            isGenerating={state === "working"}
            voice={state === "listening" ? "listening" : undefined}
            voiceElapsed="0:07"
            onStopRecording={() => setState("typed")}
            onMicPress={() => setState("listening")}
            onAttach={() => {}}
            onMention={() => {}}
            onCamera={() => {}}
            context={<ContextChip type="deal" label="Q4 pipeline" />}
            className="[&_.group\/composer]:shadow-white-3"
          />
        </div>
      </div>
    </section>
  );
}
