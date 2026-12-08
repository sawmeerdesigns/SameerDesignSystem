"use client";

import { useState, type ReactNode } from "react";
import {
  RiAlignLeft,
  RiArrowDownSLine,
  RiAttachment2,
  RiBarChartLine,
  RiCalendarLine,
  RiContractLeftRightLine,
  RiEqualizerLine,
  RiMagicLine,
  RiMailLine,
  RiTeamLine,
  RiText,
  RiTranslate2,
} from "@remixicon/react";
import { ActionCard, ActionCardChange } from "@/components/ai/action-card";
import { AgentLog } from "@/components/ai/agent-log";
import { AgentThinking } from "@/components/ai/agent-thinking";
import { AiActionButton, aiActions, type AiActionKey } from "@/components/ai/ai-action-button";
import { AiAssistedInput } from "@/components/ai/ai-assisted-input";
import { AiChatDemo } from "@/components/ai/ai-chat-demo";
import { AnswerTable } from "@/components/ai/answer-table";
import { AssistantMessage } from "@/components/ai/assistant-message";
import { Attachment } from "@/components/ai/attachment";
import { Autofill } from "@/components/ai/autofill";
import { ChatContainer, DateDivider } from "@/components/ai/chat-container";
import { ContextChip } from "@/components/ai/context-chip";
import { ConversationHistory } from "@/components/ai/conversation-history";
import { FollowUpSuggestions } from "@/components/ai/follow-up-suggestions";
import { GenerateButton } from "@/components/ai/generate-button";
import { GenerationProgress } from "@/components/ai/generation-progress";
import { MessageActions } from "@/components/ai/message-actions";
import { PromptInput, type PromptInputProps } from "@/components/ai/prompt-input";
import { ReasoningStatus } from "@/components/ai/reasoning-status";
import { RegenerateButton, VersionSwitcher } from "@/components/ai/regenerate";
import { ResponseCompletion } from "@/components/ai/response-completion";
import { ResponseError } from "@/components/ai/response-error";
import { ResponseInterruption } from "@/components/ai/response-interruption";
import { RetryButton } from "@/components/ai/retry-button";
import { Citation, SourceList } from "@/components/ai/source";
import { StopGenerationButton } from "@/components/ai/stop-generation";
import { StreamedText } from "@/components/ai/streamed-text";
import { StreamingResponse } from "@/components/ai/streaming-response";
import { SuggestedPrompts, type SuggestedPrompt } from "@/components/ai/suggested-prompts";
import { Thinking } from "@/components/ai/thinking";
import { Thread } from "@/components/ai/thread";
import { Mention, UserMessage } from "@/components/ai/user-message";
import { ActivityTimeline, type Activity } from "@/components/application/activity-timeline/activity-timeline";
import { RecordHeader } from "@/components/application/record-header/record-header";
import { Avatar } from "@/components/base/avatar/avatar";
import { Badge } from "@/components/base/badge/badge";
import { Button } from "@/components/base/buttons/button";
import { IconButton } from "@/components/base/buttons/icon-button";
import { Input } from "@/components/base/input/input";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import type { UsageRegistry } from "./types";

const noop = () => {};

/* ---------- shared chrome ---------- */

const Screen = ({ children, className = "h-120" }: { children: ReactNode; className?: string }) => (
  <div className={`flex w-full min-w-fit overflow-hidden bg-surface-secondary ${className}`}>{children}</div>
);

const NOW = new Date("2026-12-08T11:00:00");
const ACTIVITY: Activity[] = [
  { id: "1", type: "email", title: "Re: Acme renewal terms", actor: "Dana Lee", at: new Date("2026-12-06T16:20:00"), body: "Can we keep the 5% cap on add-on seats?" },
  { id: "2", type: "call", title: "Pricing call with Dana Lee", actor: "Grace Lin", at: new Date("2026-12-04T10:00:00") },
  { id: "3", type: "stage", title: "Moved to Negotiation", actor: "Grace Lin", at: new Date("2026-12-02T09:15:00") },
];

/** The deal record that most AI screens sit beside. */
function DealRecord({ actions }: { actions?: ReactNode }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-4 overflow-hidden p-6">
      <RecordHeader headingLevel={2}
        name="Acme Corp — Enterprise"
        subtitle="Acme Corp"
        owner="Grace Lin"
        stage={{ label: "Negotiation", color: "warning" }}
        value="$48,000"
        fields={[
          { label: "Close date", value: "20 Dec" },
          { label: "Champion", value: "Dana Lee" },
        ]}
        actions={actions}
      />
      <ActivityTimeline activities={ACTIVITY} now={NOW} />
    </div>
  );
}

/** Deal record with the AI Assistant open as a side panel. */
function DealWithPanel({ children, composer, tall }: { children: ReactNode; composer?: ReactNode; tall?: boolean }) {
  return (
    <Screen className={tall ? "h-136" : undefined}>
      <DealRecord />
      <ChatContainer
        context="side-panel"
        subtitle="Acme Corp — Enterprise"
        onClose={noop}
        onNewChat={noop}
        composer={composer ?? <Composer />}
        className={tall ? "w-132" : undefined}
      >
        {children}
      </ChatContainer>
    </Screen>
  );
}

function Composer(props: Partial<PromptInputProps>) {
  const [value, setValue] = useState(props.value ?? "");
  return <PromptInput onAttach={noop} onMention={noop} {...props} value={value} onChange={setValue} onSubmit={() => setValue("")} />;
}

const Ask = ({ children = "What's the latest on Acme?" }: { children?: ReactNode }) => (
  <UserMessage timestamp="10:41">{children}</UserMessage>
);

const P = ({ children }: { children: ReactNode }) => <p className="text-body-2-regular text-text-primary">{children}</p>;

const ANSWER = (
  <P>
    Acme Corp is in Negotiation at $48,000, closing 20 Dec<Citation index={1} />. Dana Lee asked on Friday whether the 5% cap covers
    add-on seats<Citation index={2} />. Legal review is still open.
  </P>
);
const PARTIAL = "Acme Corp is in Negotiation at $48,000, closing 20 Dec. Dana Lee asked on Friday whether the 5% cap";

const SOURCES = [
  { title: "Acme Corp — Enterprise", meta: "Deal · Negotiation", type: "deal" as const, href: "#" },
  { title: "Re: Acme renewal terms", meta: "Email · 2 days ago", type: "email" as const, href: "#" },
];

const PROMPTS: SuggestedPrompt[] = [
  { id: "1", icon: RiBarChartLine, prompt: "Summarize my Q4 pipeline", hint: "Stage totals and risks" },
  { id: "2", icon: RiMailLine, prompt: "Draft a follow-up email", hint: "For the Acme deal" },
  { id: "3", icon: RiCalendarLine, prompt: "Prep for today's meetings", hint: "Notes and open items" },
  { id: "4", icon: RiTeamLine, prompt: "Who needs attention?", hint: "Contacts gone quiet" },
];

/** Email composer surface: To / Subject over a body, with a bottom toolbar. */
function EmailComposer({ body, toolbar, overlay }: { body: ReactNode; toolbar: ReactNode; overlay?: ReactNode }) {
  return (
    <Screen>
      <div className="flex w-64 shrink-0 flex-col gap-1 border-e border-border-subtle p-4">
        <p className="px-2 pb-2 text-label-2-medium text-text-tertiary">Acme Corp — Enterprise</p>
        {["Re: Acme renewal terms", "Order form v3", "Security review done"].map((t, i) => (
          <div key={t} className={`flex flex-col rounded-default px-2 py-2 ${i === 0 ? "bg-surface-secondary-selected" : ""}`}>
            <span className="truncate text-label-1-medium text-text-primary">{t}</span>
            <span className="text-caption-1-medium text-text-tertiary">Dana Lee · {6 - i * 2} Dec</span>
          </div>
        ))}
      </div>
      <div className="relative flex flex-1 flex-col p-6">
        <div className="flex flex-1 flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
          <div className="flex items-center gap-2 border-b border-border-subtle px-4 py-3 text-body-2-regular">
            <span className="text-text-tertiary">To</span>
            <Avatar name="Dana Lee" size="xs" decorative />
            <span className="text-text-primary">Dana Lee</span>
          </div>
          <div className="border-b border-border-subtle px-4 py-3 text-body-2-regular text-text-primary">Re: Acme renewal terms</div>
          <div className="flex-1 px-4 py-4 text-body-2-regular text-text-primary">{body}</div>
          <div className="flex items-center gap-2 border-t border-border-subtle px-3 py-2">{toolbar}</div>
        </div>
        {overlay}
      </div>
    </Screen>
  );
}

const Spacer = () => <span className="flex-1" />;
const SendButton = () => <Button size="sm">Send</Button>;
const AttachButton = () => <IconButton icon={RiAttachment2} label="Attach file" size="sm" />;

const DRAFT = (
  <>
    <p>Hi Dana,</p>
    <p className="mt-3">
      Thanks for the time on Thursday. <mark className="rounded-sm bg-surface-primary-selected text-text-primary">Yes, the 5% renewal cap applies to add-on seats as well, so your 40 field reps are covered at the same rate.</mark>{" "}
      I&apos;ll send the revised order form by Friday.
    </p>
    <p className="mt-3">Best, Grace</p>
  </>
);

const TRANSFORMS = [
  { id: "change-tone", label: "Change tone", icon: RiEqualizerLine },
  { id: "translate", label: "Translate", icon: RiTranslate2 },
  { id: "shorter", label: "Make shorter", icon: RiContractLeftRightLine },
  { id: "longer", label: "Make longer", icon: RiAlignLeft },
  { id: "simplify", label: "Simplify", icon: RiText },
];

/** Contact list behind the autofill card. */
function ContactList() {
  return (
    <div className="flex min-w-0 flex-1 flex-col p-6">
      <div className="flex items-center justify-between pb-4">
        <h2 className="text-heading-3-semibold text-text-primary">Contacts</h2>
        <span className="text-label-2-medium text-text-tertiary tabular-nums">1,248 contacts</span>
      </div>
      <div className="flex flex-col overflow-hidden rounded-large border border-border-subtle bg-surface-primary">
        {[
          ["Dana Lee", "VP Operations", "Acme Corp"],
          ["Marco Ruiz", "Legal counsel", "Acme Corp"],
          ["Priya Shah", "Head of RevOps", "Northwind Traders"],
          ["Tom Becker", "CFO", "Globex"],
          ["Ana Costa", "Procurement lead", "Initech"],
        ].map(([n, r, c]) => (
          <div key={n} className="flex items-center gap-3 border-b border-border-subtle px-4 py-3 last:border-b-0">
            <Avatar name={n} size="sm" decorative />
            <span className="flex-1 text-label-1-medium text-text-primary">{n}</span>
            <span className="w-40 text-body-3-regular text-text-secondary">{r}</span>
            <span className="w-40 text-body-3-regular text-text-secondary">{c}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- registry ---------- */

export const USAGE: UsageRegistry = {
  "ai-ai-chat-interactive": {
    screen: (
      <Screen className="h-130">
        <div className="hidden w-72 shrink-0 flex-col gap-3 p-6 lg:flex">
          <h2 className="text-heading-3-semibold text-text-primary">Q4 pipeline</h2>
          {[
            ["Acme Corp", "Negotiation", "$48,000"],
            ["Northwind Traders", "Proposal", "$22,500"],
            ["Globex", "Discovery", "$6,800"],
          ].map(([n, s, v]) => (
            <div key={n} className="flex flex-col gap-1 rounded-large border border-border-subtle bg-surface-primary p-3">
              <span className="text-label-1-medium text-text-primary">{n}</span>
              <span className="flex justify-between text-body-3-regular text-text-secondary">
                {s}
                <span className="text-text-primary">{v}</span>
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-1 p-4">
          <AiChatDemo className="h-full" />
        </div>
      </Screen>
    ),
    caption: "Pipeline view with the assistant docked: pick a prompt to see thinking, steps, the streamed answer and Stop",
    use: [
      "Reference for wiring a real model: thinking, agent log, streamed answer and stop in one flow",
      "A full-page or docked assistant that answers questions about deals, contacts and pipeline",
      "Prototyping the end-to-end AI experience with scripted answers",
    ],
    avoid: [
      "A single AI field in a form — use AI-assisted input",
      "A one-shot draft inside an editor — use Generate",
      "Building the shell yourself — compose Chat container, Prompt input and Assistant message",
    ],
  },

  "ai-agent-thinking": {
    screen: (
      <DealWithPanel composer={<Composer value="" isGenerating onStop={noop} />}>
        <Ask>Which deals could slip past Q4?</Ask>
        <AgentThinking label="Searching deals" tone="ai" />
      </DealWithPanel>
    ),
    caption: "The assistant panel right after a question is sent, before the first step or word arrives",
    use: [
      "The gap between sending a question and the first step or token",
      "Short agent waits where an elapsed timer reassures the user",
      "Inline in a message slot, where the answer will appear",
    ],
    avoid: [
      "Showing named steps as they run — use Agent log",
      "A compact status line under a finished answer — use Reasoning status",
      "Loading non-AI data — use Spinner or Skeleton",
    ],
  },

  "ai-agent-log": {
    screen: (
      <DealWithPanel composer={<Composer value="" isGenerating onStop={noop} />}>
        <Ask>Prep me for the Acme legal call</Ask>
        <AgentLog
          steps={[
            { id: "1", label: "Read the deal record", detail: "Acme Corp — Enterprise", status: "done" },
            { id: "2", label: "Read the last 3 emails", detail: "Dana Lee", status: "done" },
            { id: "3", label: "Checked open tasks", detail: "2 open", status: "running" },
            { id: "4", label: "Drafting the brief", status: "pending" },
          ]}
        />
      </DealWithPanel>
    ),
    caption: "An agent working through a deal: finished steps go quiet, the running step shimmers",
    use: [
      "Multi-step agent work where the user should see what was read and checked",
      "Collapsed \"Worked for 6s\" summary above a finished answer",
      "Tool calls that touch CRM records, so the user can trust the result",
    ],
    avoid: [
      "A fixed, known sequence for a document or report — use Generation progress",
      "A single short wait — use Agent thinking",
      "Audit history of a record — use Activity timeline",
    ],
  },

  "ai-streamed-text": {
    screen: (
      <DealWithPanel composer={<Composer value="" isGenerating onStop={noop} />}>
        <Ask />
        <StreamedText isStreaming text={"Acme Corp is in Negotiation at $48,000, closing 20 Dec.\nLegal review is still open; Marco Ruiz owns it on their side.\nSend the revised order form by"} />
      </DealWithPanel>
    ),
    caption: "An answer arriving line by line in the deal panel, with the gold caret on the growing edge",
    use: [
      "Rendering model tokens as they arrive in any assistant answer",
      "Long plain-text answers where per-word animation would stutter",
      "Inside a custom message layout that needs only the text stream",
    ],
    avoid: [
      "Text that is already complete — render plain text",
      "A full assistant turn with status and stop — use Streaming response or Assistant message",
      "Typewriter effects on marketing copy — use static text",
    ],
  },

  "ai-ai-action-button": {
    screen: (
      <Screen className="h-110">
        <DealRecord
          actions={
            <>
              <AiActionButton appearance="outline">Ask AI</AiActionButton>
              <Button variant="secondary">Edit</Button>
              <Button>Log activity</Button>
            </>
          }
        />
      </Screen>
    ),
    caption: "Deal record header: Ask AI sits with the record actions, quieter than the primary Log activity",
    use: [
      "Entry points to an AI action on a record, field or selection",
      "Opening the assistant scoped to the current deal or contact",
      "Icon-only in dense toolbars, with an accessible name",
    ],
    avoid: [
      "The main AI commit in a composer — use Generate",
      "Non-AI actions — use Button",
      "Choosing between several rewrites — use Transform",
    ],
  },

  "ai-ai-actions-configurations": {
    screen: (
      <Screen className="h-100">
        <div className="flex flex-1 flex-col gap-4 p-6">
          <div className="flex items-center gap-3">
            <h2 className="flex-1 text-heading-3-semibold text-text-primary">Call notes · Acme Corp</h2>
            <Badge size="sm">14 Nov</Badge>
          </div>
          <div className="flex flex-1 flex-col gap-4 rounded-large border border-border-subtle bg-surface-primary p-5">
            <p className="text-body-2-regular text-text-primary">
              Call with Dana Lee and Marco Ruiz. They want a 3-year term at the current $48,000 a year, with a 5% cap on renewals. Legal
              needs our updated DPA before they sign. Procurement asked whether we can split invoicing across two cost centres. Security
              review is done; SSO for the 40 field reps is a must-have for Q1. Budget sign-off moves to the CFO above $50,000.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border-subtle pt-4">
              {(Object.keys(aiActions) as AiActionKey[]).map((k) => (
                <AiActionButton key={k} appearance="ghost" size="sm" icon={aiActions[k].icon}>
                  {aiActions[k].label}
                </AiActionButton>
              ))}
            </div>
          </div>
        </div>
      </Screen>
    ),
    caption: "Call notes with Summarize, Explain and Improve as quiet ghost actions under the text",
    use: [
      "A consistent icon and label for the same AI verb across the product",
      "A row of AI actions under a note, email or long answer",
      "Picking the right preset instead of inventing a new label",
    ],
    avoid: [
      "Rewriting selected text in several ways — use Transform",
      "Starting a draft from scratch — use Generate",
      "More than three actions in a row — group them in a Menu",
    ],
  },

  "ai-transform": {
    screen: (
      <EmailComposer
        body={DRAFT}
        toolbar={
          <>
            <AiActionButton appearance="outline" size="sm" icon={RiMagicLine} trailingIcon={RiArrowDownSLine} aria-expanded>
              Transform
            </AiActionButton>
            <AttachButton />
            <Spacer />
            <SendButton />
          </>
        }
        overlay={
          <div className="absolute start-9 bottom-17">
            <Menu aria-label="Transform" onAction={noop} className="w-60">
              {TRANSFORMS.map((o) => (
                <MenuItem key={o.id} id={o.id} leadingIcon={o.icon}>
                  {o.label}
                </MenuItem>
              ))}
            </Menu>
          </div>
        }
      />
    ),
    caption: "Email reply with a sentence selected and the Transform menu open from the composer toolbar",
    use: [
      "Rewriting selected text in an email, note or AI answer",
      "Offering tone, length and translation in one place",
      "Editors where the user already has a draft",
    ],
    avoid: [
      "Writing a first draft — use Generate",
      "A single fixed action like Summarize — use AI action button",
      "Non-AI options — use Menu",
    ],
  },

  "ai-generate": {
    screen: (
      <EmailComposer
        body={
          <div className="flex h-full flex-col gap-3">
            <p className="text-text-tertiary">Write your reply, or describe it and generate a draft</p>
            <div className="flex items-center gap-2 rounded-default border border-border-default px-3 py-2">
              <span className="flex-1 text-text-primary">Confirm the 5% cap covers add-on seats and promise the order form by Friday</span>
              <GenerateButton />
            </div>
          </div>
        }
        toolbar={
          <>
            <AttachButton />
            <Spacer />
            <Button size="sm" variant="secondary" isDisabled>
              Send
            </Button>
          </>
        }
      />
    ),
    caption: "Empty email reply: the prompt line and Generate are the one gold action until there is a draft",
    use: [
      "The single commit that starts an AI draft in a composer or form",
      "Turning a short instruction into an email, note or summary",
      "Places where Generate is the main action until content exists",
    ],
    avoid: [
      "Secondary AI entry points on a record — use AI action button",
      "Sending a chat question — use Prompt input",
      "More than one per view — keep one gold action",
    ],
  },

  "ai-ai-assisted-input": {
    screen: (
      <Screen className="h-110">
        <div className="mx-auto flex w-full max-w-160 flex-col gap-5 p-6">
          <h2 className="text-heading-3-semibold text-text-primary">New deal</h2>
          <div className="flex flex-col gap-4 rounded-large border border-border-subtle bg-surface-primary p-5">
            <div className="grid grid-cols-2 gap-4">
              <Input label="Company" defaultValue="Northwind Traders" />
              <Input label="Deal value" defaultValue="$22,500" />
            </div>
            <AiAssistedInput
              label="Deal summary"
              status="suggested"
              defaultValue="Annual renewal for 60 seats, upsell to Enterprise for SSO. Priya Shah is the champion; procurement wants a decision before 31 Jan."
            />
            <div className="flex justify-end gap-2 border-t border-border-subtle pt-4">
              <Button variant="secondary">Cancel</Button>
              <Button>Create deal</Button>
            </div>
          </div>
        </div>
      </Screen>
    ),
    caption: "New deal form where the summary field was drafted by AI and stays editable",
    use: [
      "A single field AI can draft or improve from context, like a deal summary",
      "Fields where the user should review and edit the suggestion",
      "Forms that mix typed and AI-drafted values",
    ],
    avoid: [
      "Filling several fields at once — use Autofill",
      "Plain data entry — use Text input or Textarea",
      "Open-ended questions — use Prompt input",
    ],
  },

  "ai-autofill": {
    screen: (
      <Screen>
        <ContactList />
        <div className="flex w-100 shrink-0 flex-col border-s border-border-subtle bg-surface-primary p-5">
          <Autofill title="New contact" status="filled" onAutofill={noop}>
            <AiAssistedInput label="Name" status="suggested" defaultValue="Marco Ruiz" />
            <AiAssistedInput label="Role" status="suggested" defaultValue="Legal counsel" />
            <AiAssistedInput label="Company" status="suggested" defaultValue="Acme Corp" />
          </Autofill>
        </div>
      </Screen>
    ),
    caption: "Contact list with a new contact filled from Marco Ruiz's email signature",
    use: [
      "Filling a group of fields from an email, call or record in one go",
      "Create flows where the source already holds the details",
      "Showing which values were suggested so the user checks them",
    ],
    avoid: [
      "A single field — use AI-assisted input",
      "Copying values between records — use plain defaults",
      "Long free text — use Generate in an editor",
    ],
  },

  "ai-reasoning-status-indicator": {
    screen: (
      <DealWithPanel composer={<Composer value="" isGenerating onStop={noop} />}>
        <Ask>Is Acme likely to close by 20 Dec?</Ask>
        <ReasoningStatus variant="chip">Reading the deal record…</ReasoningStatus>
      </DealWithPanel>
    ),
    caption: "Deal panel telling the user what the assistant is reading right now",
    use: [
      "One line naming what the model is doing right now",
      "Compact busy state in a side panel or inline field",
      "Status that changes text as the agent moves on",
    ],
    avoid: [
      "A list of steps — use Agent log",
      "Collapsible reasoning shown after the answer — use Thinking",
      "Non-AI loading — use Spinner",
    ],
  },

  "ai-thinking-processing": {
    screen: (
      <DealWithPanel>
        <Ask>Is Acme likely to close by 20 Dec?</Ask>
        <AssistantMessage
          thinking={
            <Thinking duration={6} defaultExpanded>
              <p className="text-body-2-regular text-text-secondary">Checked the deal stage, the last three emails and two open tasks on Acme Corp.</p>
            </Thinking>
          }
        >
          <P>Likely, if legal signs off this week. Dana Lee confirmed budget and the only open item is the DPA review.</P>
        </AssistantMessage>
      </DealWithPanel>
    ),
    caption: "A finished answer with its reasoning expanded above it",
    use: [
      "Showing what the model checked before answering, collapsed by default",
      "The processing state while reasoning runs, then \"Thought for 6s\"",
      "Answers where the user may want to audit the reasoning",
    ],
    avoid: [
      "Named tool steps — use Agent log",
      "The answer itself — use Assistant message",
      "A short wait with no reasoning to show — use Agent thinking",
    ],
  },

  "ai-generation-progress": {
    screen: (
      <Screen className="h-110">
        <DealRecord />
        <div className="flex w-100 shrink-0 flex-col gap-4 border-s border-border-subtle bg-surface-primary p-5">
          <h2 className="text-heading-4-semibold text-text-primary">Account brief</h2>
          <p className="text-body-3-regular text-text-secondary">Building a one-page brief for the legal call with Acme Corp</p>
          <GenerationProgress activeIndex={2} steps={["Reading the deal record", "Searching emails", "Drafting the brief", "Formatting"]} />
        </div>
      </Screen>
    ),
    caption: "Deal record generating an account brief through a fixed set of steps",
    use: [
      "Generating a document or report through known, fixed stages",
      "Long jobs where the user wants to see how far along it is",
      "A panel or card that will be replaced by the result",
    ],
    avoid: [
      "Open-ended agent work — use Agent log",
      "File uploads or imports — use Progress",
      "A short wait — use Agent thinking",
    ],
  },

  "ai-streaming-response-partial-response": {
    screen: (
      <DealWithPanel composer={<Composer value="" isGenerating onStop={noop} />}>
        <Ask />
        <StreamingResponse status="Writing…" showCursor>
          {PARTIAL}
        </StreamingResponse>
      </DealWithPanel>
    ),
    caption: "The answer streaming in the deal panel while the composer shows Stop",
    use: [
      "An assistant turn while tokens are still arriving",
      "Showing a writing status next to the partial answer",
      "Any panel where the answer replaces a thinking state",
    ],
    avoid: [
      "Only the text stream in a custom layout — use Streamed text",
      "A finished answer — use Assistant message",
      "A stopped answer — use Response interruption",
    ],
  },

  "ai-stop-generation": {
    screen: (
      <EmailComposer
        body={
          <div className="flex flex-col gap-3">
            <StreamedText isStreaming text={"Hi Dana,\nThanks for the time on Thursday. Yes, the 5% renewal cap applies to add-on seats as well, so"} />
          </div>
        }
        toolbar={
          <>
            <StopGenerationButton />
            <span className="text-caption-1-medium text-text-tertiary">Press Esc to stop</span>
            <Spacer />
            <Button size="sm" variant="secondary" isDisabled>
              Send
            </Button>
          </>
        }
      />
    ),
    caption: "Email draft being written, with Stop always in reach and an Esc hint",
    use: [
      "Every place AI is writing, so the user can halt it",
      "Next to the generating control, or in place of Send",
      "Long drafts the user may realise are going the wrong way",
    ],
    avoid: [
      "Cancelling a form or dialog — use Button",
      "Stopping a voice recording — use the composer's voice state",
      "After generation ends — swap it for Regenerate",
    ],
  },

  "ai-response-error": {
    screen: (
      <DealWithPanel>
        <Ask>Summarize every Q4 deal over $20,000</Ask>
        <ResponseError type="rate-limited" onRetry={noop} />
      </DealWithPanel>
    ),
    caption: "The assistant couldn't answer: the error sits where the answer would be, with a way forward",
    use: [
      "Failed, offline, rate-limited or filtered AI answers",
      "In the message slot, so the error replaces the answer",
      "Errors that need a Retry or an explanation",
    ],
    avoid: [
      "Form validation — use Helper text",
      "Page-level problems — use Alert",
      "A message that failed to send — use User message failed state",
    ],
  },

  "ai-retry-response": {
    screen: (
      <Screen className="h-110">
        <DealRecord />
        <div className="flex w-100 shrink-0 flex-col gap-3 border-s border-border-subtle bg-surface-primary p-5">
          <h2 className="text-heading-4-semibold text-text-primary">Call summary</h2>
          <p className="text-body-2-regular text-text-secondary">Couldn&apos;t summarize the pricing call with Dana Lee. The recording is still processing</p>
          <div>
            <RetryButton />
          </div>
        </div>
      </Screen>
    ),
    caption: "Call summary card on a deal that failed, with a single Retry",
    use: [
      "Re-running a failed AI request in place",
      "Inside error states for summaries, drafts and answers",
      "Showing that a retry is running",
    ],
    avoid: [
      "Asking for a different answer to a good response — use Regenerate",
      "Retrying non-AI requests — use Button",
      "Errors that need explanation — use Response error",
    ],
  },

  "ai-regenerate-response": {
    screen: (
      <DealWithPanel>
        <Ask>Draft a one-line update for the Acme deal</Ask>
        <AssistantMessage>
          <P>Acme is in Negotiation at $48,000; legal review on the DPA is the last step before signature on 20 Dec.</P>
        </AssistantMessage>
        <div className="flex items-center gap-2">
          <VersionSwitcher current={2} total={3} onChange={noop} />
          <RegenerateButton />
        </div>
      </DealWithPanel>
    ),
    caption: "Second of three drafts, with Regenerate to ask for another",
    use: [
      "Asking for another version of a good answer",
      "Paging between versions of the same answer",
      "Under drafts where tone or length matters",
    ],
    avoid: [
      "Failed answers — use Retry",
      "Specific rewrites like shorter or friendlier — use Transform",
      "The whole action row — use Message actions",
    ],
  },

  "ai-response-interruption": {
    screen: (
      <DealWithPanel>
        <Ask />
        <ResponseInterruption onContinue={noop} onRegenerate={noop}>
          <P>{PARTIAL}</P>
        </ResponseInterruption>
      </DealWithPanel>
    ),
    caption: "An answer the user stopped halfway, kept honestly with Continue and Regenerate",
    use: [
      "Answers the user stopped or the connection cut",
      "Keeping the partial text instead of discarding it",
      "Offering Continue and Regenerate in place",
    ],
    avoid: [
      "Failed answers with no text — use Response error",
      "A complete answer — use Response completion",
      "Paused uploads or imports — use Progress",
    ],
  },

  "ai-response-completion": {
    screen: (
      <DealWithPanel>
        <Ask />
        <ResponseCompletion state="complete" actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>
          {ANSWER}
        </ResponseCompletion>
      </DealWithPanel>
    ),
    caption: "A finished answer settling, with its actions revealed underneath",
    use: [
      "The moment an answer finishes and its actions appear",
      "A disclaimer under AI answers that need one",
      "Custom answer layouts that still need the finished state",
    ],
    avoid: [
      "The full message with sources and thinking — use Assistant message",
      "A stopped answer — use Response interruption",
      "Toasting that a background job finished — use Toast",
    ],
  },

  "ai-message-actions": {
    screen: (
      <DealWithPanel>
        <Ask />
        <AssistantMessage>{ANSWER}</AssistantMessage>
        <MessageActions timestamp="10:42" onCopy={noop} onRegenerate={noop} onShare={noop} readAloud="idle" onReadAloudChange={noop} />
      </DealWithPanel>
    ),
    caption: "Copy, regenerate, read aloud and share under an answer in the deal panel",
    use: [
      "The action row under every assistant answer",
      "Copy on user messages, revealed on hover or focus",
      "Version paging when an answer has been regenerated",
    ],
    avoid: [
      "Record actions like Edit or Delete — use Button or Menu",
      "Rating an answer — use Answer feedback",
      "Actions the product can't actually perform — leave them out",
    ],
  },

  "ai-context-chip-attachment": {
    screen: (
      <DealWithPanel
        composer={
          <Composer
            value="Compare this with what we agreed on the call"
            context={
              <>
                <ContextChip type="deal" label="Acme Corp — Enterprise" onRemove={noop} />
                <ContextChip type="contact" label="Dana Lee" onRemove={noop} />
              </>
            }
            attachments={<Attachment name="Order form v3.pdf" meta="1.2 MB" onRemove={noop} />}
          />
        }
      >
        <Ask>What changed in the order form?</Ask>
        <AssistantMessage>
          <P>Version 3 adds the 5% renewal cap and moves the start date to 1 Jan. Pricing stays at $48,000 a year.</P>
        </AssistantMessage>
      </DealWithPanel>
    ),
    caption: "Composer scoped to the deal and Dana Lee, with the order form attached",
    use: [
      "Showing which records and files the question is about",
      "Letting the user remove context before sending",
      "Upload progress and failures for files sent to the assistant",
    ],
    avoid: [
      "Filtering a list — use Chip or Tag",
      "Files on a record — use File upload",
      "Status labels — use Badge",
    ],
  },

  "ai-prompt-input": {
    screen: (
      <Screen>
        <div className="mx-auto flex w-full max-w-180 flex-col justify-center gap-5 p-8">
          <h2 className="text-heading-2-semibold text-text-primary">Ask about your deals, contacts or pipeline</h2>
          <Composer value="Which Q4 deals over $20,000 have no activity in two weeks?" context={<ContextChip type="deal" label="Q4 pipeline" onRemove={noop} />} onMicPress={noop} />
          <SuggestedPrompts variant="chip" prompts={PROMPTS.slice(0, 3)} onSelect={noop} />
        </div>
      </Screen>
    ),
    caption: "Assistant home: the composer with a question typed and the Q4 pipeline in context",
    use: [
      "Asking the assistant anything, in a full page or side panel",
      "Attaching files, mentioning records and dictating",
      "Swapping Send for Stop while the answer is generating",
    ],
    avoid: [
      "A single form field AI can draft — use AI-assisted input",
      "Searching records — use Search",
      "Command shortcuts — use Command menu",
    ],
  },

  "ai-user-message": {
    screen: (
      <DealWithPanel>
        <DateDivider label="Today" />
        <UserMessage timestamp="10:41" onCopy={noop}>
          What&apos;s the latest on <Mention>@Acme Corp</Mention>?
        </UserMessage>
        <AssistantMessage>{ANSWER}</AssistantMessage>
        <UserMessage timestamp="10:43" context={<ContextChip type="contact" label="Dana Lee" />}>
          Draft a reply confirming the cap
        </UserMessage>
      </DealWithPanel>
    ),
    caption: "The user's side of a conversation, with a record mention and attached context",
    use: [
      "The user's turn in any assistant conversation",
      "Showing mentions, context and files sent with the question",
      "Sending, failed and long collapsible messages",
    ],
    avoid: [
      "Comments between teammates — use Activity timeline",
      "The assistant's answer — use Assistant message",
      "Notes on a record — use Card",
    ],
  },

  "ai-assistant-message": {
    screen: (
      <DealWithPanel tall>
        <AssistantMessage thinking={<Thinking duration={4} />} actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>
          <P>Two deals close in December, worth $70,500 together.</P>
          <AnswerTable
            caption="Closing in December"
            columns={["Deal", "Value"]}
            align={["start", "end"]}
            rows={[
              ["Acme Corp", "$48,000"],
              ["Northwind Traders", "$22,500"],
            ]}
          />
          <SourceList sources={SOURCES} />
        </AssistantMessage>
      </DealWithPanel>
    ),
    caption: "An answer with reasoning, a small table, sources and actions",
    use: [
      "Every assistant turn: text, tables, code, sources and actions",
      "Streaming, stopped, error and regenerating states in one component",
      "Answers that cite CRM records",
    ],
    avoid: [
      "A proposed change the user must approve — use Action card",
      "System notices — use Alert",
      "Only the text stream — use Streamed text",
    ],
  },

  "ai-action-card": {
    screen: (
      <DealWithPanel>
        <Ask>Move Acme to Negotiation</Ask>
        <ActionCard type="update-deal" onApprove={noop} onEdit={noop} onDismiss={noop}>
          <ActionCardChange label="Stage" from="Proposal" to="Negotiation" />
        </ActionCard>
      </DealWithPanel>
    ),
    caption: "The assistant proposes a stage change; nothing happens until the user approves",
    use: [
      "Any change the assistant wants to make to a record",
      "Drafted emails, tasks and meetings waiting for approval",
      "Showing the result with Undo once applied",
    ],
    avoid: [
      "Read-only answers — use Assistant message",
      "Confirming a destructive action the user started — use Modal",
      "Notifications — use Toast",
    ],
  },

  "ai-thread": {
    screen: (
      <DealWithPanel>
        <Ask>Draft a one-line update for the Acme deal</Ask>
        <Thread current={2} total={3} onVersionChange={noop} defaultExpanded>
          <AssistantMessage>
            <P>Acme is in Negotiation at $48,000; legal review on the DPA is the last step before signature on 20 Dec.</P>
          </AssistantMessage>
        </Thread>
      </DealWithPanel>
    ),
    caption: "An answer regenerated three times, with its versions threaded under one turn",
    use: [
      "Keeping regenerated versions of an answer together",
      "Branches where the user edits and resends a question",
      "Comparing versions without scrolling the conversation",
    ],
    avoid: [
      "A plain conversation — stack messages in Chat container",
      "Email threads — use Activity timeline",
      "Only paging versions — use Regenerate's version switcher",
    ],
  },

  "ai-follow-up-suggestions": {
    screen: (
      <DealWithPanel tall>
        <AssistantMessage>{ANSWER}</AssistantMessage>
        <FollowUpSuggestions
          suggestions={[
            { id: "a", question: "What's blocking legal review?" },
            { id: "b", question: "Draft the follow-up email to Dana" },
            { id: "c", question: "Compare with similar won deals" },
          ]}
          onSelect={noop}
          onDismiss={noop}
        />
      </DealWithPanel>
    ),
    caption: "Next questions offered under the latest answer",
    use: [
      "Likely next questions after an answer",
      "Guiding users who don't know what to ask next",
      "Only under the latest answer",
    ],
    avoid: [
      "An empty chat — use Suggested prompts",
      "Actions that change data — use Action card",
      "Filters — use Chip",
    ],
  },

  "ai-suggested-prompts": {
    screen: (
      <DealWithPanel>
        <div className="flex flex-col gap-4 py-4">
          <p className="text-heading-4-semibold text-text-primary">Ask about this deal</p>
          <SuggestedPrompts prompts={PROMPTS} onSelect={noop} />
        </div>
      </DealWithPanel>
    ),
    caption: "An empty assistant panel on the deal, with four starting points",
    use: [
      "Empty chats, so the first question is one click away",
      "Showing what the assistant can do on this record",
      "A chip row above the composer on small panels",
    ],
    avoid: [
      "After an answer — use Follow-up suggestions",
      "Navigation — use Sidebar or Tabs",
      "Recent searches — use Command menu",
    ],
  },

  "ai-conversation-history": {
    screen: (
      <Screen>
        <div className="flex w-72 shrink-0 flex-col border-e border-border-subtle bg-surface-primary p-3">
          <ConversationHistory
            pinned={[{ id: "p1", title: "Q4 pipeline review" }]}
            recent={[
              { id: "r1", title: "Acme renewal follow-up" },
              { id: "r2", title: "Prep for Northwind QBR" },
              { id: "r3", title: "Contacts gone quiet this month" },
              { id: "r4", title: "Globex discovery notes" },
            ]}
            activeId="r1"
            onSelect={noop}
            onRename={noop}
            onTogglePin={noop}
            onShare={noop}
            onDelete={noop}
          />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-4 bg-surface-primary p-6">
          <h2 className="text-heading-3-semibold text-text-primary">Acme renewal follow-up</h2>
          <UserMessage timestamp="10:41">What&apos;s the latest on Acme?</UserMessage>
          <AssistantMessage>{ANSWER}</AssistantMessage>
        </div>
      </Screen>
    ),
    caption: "Full-page assistant with past conversations on the left, one pinned",
    use: [
      "Returning to earlier conversations in a full-page assistant",
      "Pinning, renaming, sharing and deleting chats",
      "A drawer opened from the chat header on small screens",
    ],
    avoid: [
      "App navigation — use Sidebar",
      "Record activity — use Activity timeline",
      "Recently viewed records — use Command menu",
    ],
  },

  "ai-chat-container": {
    screen: (
      <DealWithPanel>
        <DateDivider label="Today" />
        <Ask />
        <AssistantMessage actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>{ANSWER}</AssistantMessage>
      </DealWithPanel>
    ),
    caption: "The assistant docked beside a deal: header, scrolling conversation and composer",
    use: [
      "Docking the assistant beside a record as a side panel",
      "A full-page assistant or a mobile chat screen",
      "Scroll, jump-to-latest and the composer in one frame",
    ],
    avoid: [
      "A one-off AI field — use AI-assisted input",
      "Non-AI side content — use Drawer",
      "Blocking flows — use Modal",
    ],
  },
};
