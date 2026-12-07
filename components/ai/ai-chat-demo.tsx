"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RiBarChartLine, RiMailLine, RiTeamLine } from "@remixicon/react";
import { cx } from "@/utils/cx";
import { AgentLog, type AgentStep } from "./agent-log";
import { AgentThinking } from "./agent-thinking";
import { MessageActions } from "./message-actions";
import { PromptInput } from "./prompt-input";
import { ResponseInterruption } from "./response-interruption";
import { StreamedText } from "./streamed-text";
import { SuggestedPrompts, type SuggestedPrompt } from "./suggested-prompts";
import { UserMessage } from "./user-message";

/**
 * AI Chat Demo — the whole AI layer working together, scripted so it runs without a model.
 *
 * The flow follows BoardUI's agent chat: send → Agent Thinking with a timer → Agent Log steps drawing in → the answer
 * streaming a line at a time (whole words on a steady tick, the way the server should release them) → actions that
 * really work (copy writes to the clipboard). Stop works at every stage and leaves an honest interrupted answer.
 * The composer's busy rim runs while the assistant works. Replace the scripted timers in `send()` with a real stream to ship it.
 */
type Phase = "idle" | "thinking" | "working" | "streaming";

interface Turn {
  id: number;
  question: string;
  steps: AgentStep[];
  text: string;
  status: "working" | "streaming" | "complete" | "stopped";
  seconds?: number;
}

interface Script {
  steps: { label: string; detail?: string }[];
  answer: string;
}

const SCRIPTS: Record<string, Script> = {
  pipeline: {
    steps: [
      { label: "Searched open deals", detail: "42 deals" },
      { label: "Grouped by stage", detail: "6 stages" },
      { label: "Checked last activity", detail: "9 gone quiet" },
    ],
    answer:
      "Your open pipeline is $1,284,000 across 42 deals, weighted to $512,600.\n" +
      "Negotiation holds the most value: 7 deals worth $386,000, led by Brightline Health at $240,000.\n" +
      "9 deals have had no activity in 14 days. Northwind renewal ($186,000) and Halden Logistics ($74,000) are the two to call this week.\n" +
      "You are at 71% of the Q4 target with 24 days left.",
  },
  email: {
    steps: [
      { label: "Opened Acme Corp renewal", detail: "$48,000" },
      { label: "Read the last 3 emails", detail: "Dana Lee" },
      { label: "Pulled the renewal_q1 template" },
    ],
    answer:
      "Here is a follow-up to Dana Lee:\n" +
      "Hi Dana, thanks for the pricing notes on Tuesday. I've attached the revised order form with the 3-year term at $48,000 a year and the 5% renewal cap.\n" +
      "Our updated DPA is in the same folder for your legal team. Could we book 30 minutes with Marco before Friday to close out the open points?\n" +
      "Best, Sameer",
  },
  attention: {
    steps: [
      { label: "Scanned contacts", detail: "1,248" },
      { label: "Matched open deals", detail: "42 deals" },
      { label: "Ranked by days since contact" },
    ],
    answer:
      "Four contacts on open deals have gone quiet for more than 3 weeks.\n" +
      "Marco Ruiz (Acme Corp, $48,000) — 23 days, owns the legal review.\n" +
      "Priya Shah (Halden Logistics, $74,000) — 26 days, last asked about volume pricing.\n" +
      "Tom Becker (Parcel Co., $52,000) — 31 days, no reply to the proposal.\n" +
      "Lena Ortiz (Lumen Retail, $132,000) — 22 days, procurement is waiting on her sign-off.",
  },
};

const PROMPTS: SuggestedPrompt[] = [
  { id: "pipeline", icon: RiBarChartLine, prompt: "Summarize my pipeline", hint: "Stage totals and risks" },
  { id: "email", icon: RiMailLine, prompt: "Draft a follow-up to Dana Lee", hint: "For the Acme renewal" },
  { id: "attention", icon: RiTeamLine, prompt: "Who needs attention this week?", hint: "Contacts gone quiet" },
];

function scriptFor(question: string): Script {
  const q = question.toLowerCase();
  if (q.includes("email") || q.includes("dana") || q.includes("follow")) return SCRIPTS.email;
  if (q.includes("attention") || q.includes("quiet") || q.includes("contact")) return SCRIPTS.attention;
  return SCRIPTS.pipeline;
}

export function AiChatDemo({ className }: { className?: string }) {
  const [value, setValue] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [phase, setPhase] = useState<Phase>("idle");
  const timers = useRef<number[]>([]);
  const started = useRef(0);
  const scroller = useRef<HTMLDivElement>(null);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  useEffect(() => clear, []);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const patchLast = (fn: (t: Turn) => Turn) => setTurns((all) => all.map((t, i) => (i === all.length - 1 ? fn(t) : t)));

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "smooth" });
  }, [turns, phase]);

  const send = useCallback((question: string) => {
    const script = scriptFor(question);
    clear();
    started.current = Date.now();
    setValue("");
    setTurns((all) => [
      ...all,
      {
        id: all.length,
        question,
        steps: script.steps.map((s, i) => ({ id: String(i), ...s, status: "pending" as const })),
        text: "",
        status: "working",
      },
    ]);
    setPhase("thinking");

    // Thinking, then the steps one by one, then the answer a word at a time.
    let t = 1100;
    later(() => setPhase("working"), t);
    script.steps.forEach((_, i) => {
      later(
        () =>
          patchLast((turn) => ({
            ...turn,
            steps: turn.steps.map((s, j) => (j < i ? { ...s, status: "done" } : j === i ? { ...s, status: "running" } : s)),
          })),
        t,
      );
      t += 850;
    });
    later(() => {
      patchLast((turn) => ({ ...turn, status: "streaming", steps: turn.steps.map((s) => ({ ...s, status: "done" })) }));
      setPhase("streaming");
    }, t);
    const words = script.answer.split(/(\s+)/);
    words.forEach((_, i) => {
      if (i % 2) return; // whitespace tokens ride along with the next word
      t += 38;
      later(() => patchLast((turn) => ({ ...turn, text: words.slice(0, i + 1).join("") })), t);
    });
    later(() => {
      patchLast((turn) => ({ ...turn, status: "complete", seconds: Math.round((Date.now() - started.current) / 1000) }));
      setPhase("idle");
    }, t + 200);
  }, []);

  const stop = () => {
    clear();
    patchLast((turn) => ({ ...turn, status: "stopped", steps: turn.steps.filter((s) => s.status !== "pending") }));
    setPhase("idle");
  };

  const busy = phase !== "idle";
  const last = turns[turns.length - 1];

  return (
    <div className={cx("flex h-160 w-full flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-primary", className)}>
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-border-subtle px-4">
        <span className="text-label-1-medium text-text-primary">AI Assistant</span>
        <span className="text-caption-1-medium text-text-tertiary tabular-nums">
          {turns.length === 0 ? "New chat" : `${turns.length * 2} messages`}
        </span>
      </div>

      <div ref={scroller} className="flex min-h-0 flex-1 flex-col gap-8 overflow-y-auto px-4 py-6 md:px-8">
        {turns.length === 0 && (
          <div className="m-auto flex w-full max-w-160 flex-col gap-4">
            <p className="text-heading-3-semibold text-text-primary">Ask about your deals, contacts or pipeline</p>
            <SuggestedPrompts variant="card" prompts={PROMPTS} onSelect={(p) => send(p.prompt)} />
          </div>
        )}

        {turns.map((turn) => {
          const isLast = turn === last;
          return (
            <div key={turn.id} className="mx-auto flex w-full max-w-160 flex-col gap-4">
              <UserMessage>{turn.question}</UserMessage>
              <article aria-label="Assistant message" aria-busy={turn.status === "working" || turn.status === "streaming"} className="group/message flex flex-col gap-3">
                {isLast && phase === "thinking" ? (
                  <AgentThinking label="Thinking" tone="ai" />
                ) : (
                  <AgentLog
                    steps={turn.steps}
                    title={
                      turn.status === "working" ? undefined : turn.seconds !== undefined ? `Worked for ${turn.seconds}s` : "Steps"
                    }
                  />
                )}
                {turn.status === "stopped" ? (
                  <ResponseInterruption onRegenerate={() => send(turn.question)}>
                    {turn.text ? <StreamedText text={turn.text} /> : null}
                  </ResponseInterruption>
                ) : (
                  turn.text && <StreamedText text={turn.text} isStreaming={turn.status === "streaming"} />
                )}
                {turn.status === "complete" && (
                  <MessageActions
                    timestamp="Just now"
                    onCopy={() => navigator.clipboard?.writeText(turn.text).catch(() => {})}
                    onRegenerate={() => send(turn.question)}
                  />
                )}
              </article>
            </div>
          );
        })}
      </div>

      <div className="mx-auto w-full max-w-176 shrink-0 px-4 pb-4">
        <PromptInput
          value={value}
          onChange={setValue}
          onSubmit={(v) => send(v.trim())}
          isGenerating={busy}
          onStop={stop}
          hint={null}
        />
      </div>
    </div>
  );
}
