"use client";

import {
  RiAlignLeft,
  RiBarChartLine,
  RiCalendarLine,
  RiContractLeftRightLine,
  RiEqualizerLine,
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
import { PromptInput } from "@/components/ai/prompt-input";
import { ReasoningStatus } from "@/components/ai/reasoning-status";
import { RegenerateButton, VersionSwitcher } from "@/components/ai/regenerate";
import { ResponseCompletion } from "@/components/ai/response-completion";
import { ResponseError } from "@/components/ai/response-error";
import { ResponseInterruption } from "@/components/ai/response-interruption";
import { RetryButton } from "@/components/ai/retry-button";
import { Citation } from "@/components/ai/source";
import { StopGenerationButton } from "@/components/ai/stop-generation";
import { StreamedText } from "@/components/ai/streamed-text";
import { StreamingResponse } from "@/components/ai/streaming-response";
import { SuggestedPrompts } from "@/components/ai/suggested-prompts";
import { Thinking } from "@/components/ai/thinking";
import { Thread } from "@/components/ai/thread";
import { TransformMenu } from "@/components/ai/transform-menu";
import { UserMessage, Mention } from "@/components/ai/user-message";
import { VoiceIndicator } from "@/components/ai/voice-indicator";
import { Menu, MenuItem } from "@/components/base/menu/menu";
import type { AnatomyRegistry } from "./types";

/** Root of the example inside the anatomy frame. */
const R = ":scope > div > :first-child";
const noop = () => {};

const PROMPTS = [
  { id: "1", icon: RiBarChartLine, prompt: "Summarize my pipeline", hint: "Stage totals and risks" },
  { id: "2", icon: RiMailLine, prompt: "Draft a follow-up email", hint: "For the Acme deal" },
  { id: "3", icon: RiCalendarLine, prompt: "Prep for today's meetings", hint: "Notes and open items" },
  { id: "4", icon: RiTeamLine, prompt: "Who needs attention?", hint: "Contacts gone quiet" },
];

const TRANSFORMS = [
  { id: "change-tone", label: "Change tone", icon: RiEqualizerLine },
  { id: "translate", label: "Translate", icon: RiTranslate2 },
  { id: "shorter", label: "Make shorter", icon: RiContractLeftRightLine },
  { id: "longer", label: "Make longer", icon: RiAlignLeft },
  { id: "simplify", label: "Simplify", icon: RiText },
];

const ANSWER_P = (
  <p>
    Acme Corp is in <strong>Negotiation</strong> at $48,000. Dana Lee sent pricing notes two days ago
    <Citation index={1} />.
  </p>
);

/** Anatomy specs for the "ai" gallery group, keyed by section id. */
export const ANATOMY: AnatomyRegistry = {
  "ai-ai-chat-interactive": {
    example: <AiChatDemo className="h-110 w-150" />,
    parts: [
      { name: "Surface", description: "Neutral chat frame; AI has no colour of its own at rest", token: "bg-surface-primary · border-border-subtle · rounded-large", target: R },
      { name: "Header", description: "Assistant name and a quiet message count", token: "text-label-1-medium text-text-primary · border-b border-border-subtle", target: `${R} > div:first-child` },
      { name: "Empty state", description: "Greeting shown before the first message", token: "text-heading-3-semibold text-text-primary", target: `${R} > div:nth-child(2) p` },
      { name: "Suggested prompts", description: "Starters that send at once; they disappear after the first turn", token: "bg-surface-secondary · rounded-large", target: `${R} ul` },
      { name: "Composer", description: "Prompt input; a gold rim travels its border while the assistant works", token: "bg-surface-raised · ai-accent rim when busy", target: `${R} > div:last-child` },
      { name: "Send", description: "Becomes Stop while busy; Stop works at every stage", token: "bg-action-primary", target: '[aria-label="Send message"]' },
    ],
    note: "Scripted demo of the whole layer: thinking, agent log, streamed answer and actions appear after a prompt is sent.",
  },

  "ai-agent-thinking": {
    example: <AgentThinking label="Searching deals" tone="ai" />,
    parts: [
      { name: "Status line", description: "Polite live region above the composer or in place of the answer", token: "text-label-2-medium · role=status", target: R },
      { name: "Dot grid", description: "3×3 grid whose light sweeps (wave) or orbits (spin); freezes under reduced motion", token: "bg-current · size-1", target: `${R} > span:first-child` },
      { name: "Label", description: "What it is doing now, one short phrase; a highlight passes over it", token: ".ai-shimmer-text · tone ai = text-ai-text", target: `${R} > span:nth-child(2)` },
      { name: "Timer", description: "Seconds since it started. Optional", token: "text-caption-1-medium text-text-tertiary tabular-nums", target: `${R} > span:nth-child(3)` },
    ],
  },

  "ai-agent-log": {
    example: (
      <AgentLog
        className="w-100"
        title="Working on it"
        steps={[
          { id: "1", label: "Searched open deals", detail: "42 deals", status: "done" },
          { id: "2", label: "Read the last 3 emails", detail: "Dana Lee", status: "done" },
          { id: "3", label: "Drafting the answer", status: "running" },
        ]}
      />
    ),
    parts: [
      { name: "Title", description: "Working on it while running, Worked for Ns when done", token: "text-label-2-medium text-text-secondary", target: `${R} > div` },
      { name: "Tree guide", description: "Curved branch that draws itself in beside each new row", token: "text-border-default · 1px stroke", target: `${R} li svg` },
      { name: "Step label", description: "What the assistant did, past tense once finished", token: "text-body-2-regular text-text-secondary", target: `${R} li > div > span:first-child` },
      { name: "Detail", description: "Quiet meta: a count, a source or a duration", token: "text-caption-1-medium text-text-tertiary tabular-nums", target: `${R} li > div > span:nth-child(2)` },
      { name: "Check", description: "Marks a finished step; failed steps show an error cross", token: "text-icon-secondary", target: `${R} li > div > svg` },
      { name: "Running step", description: "The step in progress shimmers; pending steps stay hidden", token: ".ai-shimmer-text · aria-current=step", target: `${R} li[aria-current=step]` },
    ],
  },

  "ai-streamed-text": {
    example: (
      <StreamedText
        className="w-120"
        isStreaming
        text={"Acme Corp is in Negotiation at $48,000, with a close date of 20 Dec.\nLegal review is still open; Marco Ruiz owns it"}
      />
    ),
    parts: [
      { name: "Answer region", description: "Polite live region, busy while text arrives", token: "aria-live=polite · gap-3", target: R },
      { name: "Settled line", description: "Fades in once, then never re-animates", token: "text-body-1-regular text-text-primary", target: `${R} > p:first-child` },
      { name: "Growing line", description: "The last line; only this one gains words", token: "text-body-1-regular text-text-primary", target: `${R} > p:last-child` },
      { name: "Caret", description: "Gold growing edge, shown only while streaming", token: "bg-ai-accent · rounded-full", target: `${R} > p:last-child > span` },
    ],
  },

  "ai-ai-action-button": {
    example: (
      <div className="flex items-center gap-3">
        <AiActionButton appearance="filled" size="md">
          <span>Ask AI</span>
        </AiActionButton>
        <AiActionButton appearance="filled" size="md" isLoading>
          Ask AI
        </AiActionButton>
      </div>
    ),
    parts: [
      { name: "Container", description: "Neutral surface and border; filled, outline or ghost; never the gold accent", token: "bg-ai-surface-mid · border-ai-border · rounded-default", target: `${R} > button:first-child` },
      { name: "Sparkle", description: "Marks the action as AI; swap for a task icon in configurations", token: "text-ai-icon · size-4.5 (md)", target: `${R} > button:first-child > svg` },
      { name: "Label", description: "Short verb. Hidden with iconOnly, where it becomes the accessible name", token: "text-label-1-medium text-ai-text", target: `${R} > button:first-child > span` },
      { name: "Loading dots", description: "Replace the sparkle while the action runs", token: "LoadingDots · text-ai-icon", target: `${R} > button:last-child > span` },
    ],
  },

  "ai-ai-actions-configurations": {
    example: (
      <div className="flex items-center gap-3">
        {(Object.keys(aiActions) as AiActionKey[]).map((k) => (
          <AiActionButton key={k} appearance="outline" icon={aiActions[k].icon}>
            <span>{aiActions[k].label}</span>
          </AiActionButton>
        ))}
      </div>
    ),
    parts: [
      { name: "Action", description: "An AI Action Button preset, not a new component", token: "AiActionButton appearance=outline · border-ai-border", target: `${R} > button:first-child` },
      { name: "Task icon", description: "Replaces the sparkle to say what the action does", token: "text-ai-icon", target: `${R} > button:first-child > svg` },
      { name: "Verb", description: "One word: Summarize, Explain or Improve", token: "text-label-2-medium text-ai-text", target: `${R} > button:first-child > span` },
      { name: "Set", description: "Show only the actions that fit the record", token: "aiActions catalog", target: `${R} > button:last-child` },
    ],
  },

  "ai-transform": {
    example: (
      <div className="flex flex-col items-start gap-2">
        <TransformMenu onAction={noop} />
        <Menu aria-label="Transform" className="w-60">
          {TRANSFORMS.map((o) => (
            <MenuItem key={o.id} id={o.id} leadingIcon={o.icon}>
              {o.label}
            </MenuItem>
          ))}
        </Menu>
      </div>
    ),
    parts: [
      { name: "Trigger", description: "Outline AI Action Button that opens the menu", token: "border-[1.5px] border-ai-border · rounded-default", target: `${R} > button` },
      { name: "Magic icon", description: "Leading glyph for rewrite actions", token: "text-ai-icon", target: `${R} > button > svg:first-child` },
      { name: "Chevron", description: "Turns over while the menu is open", token: "text-ai-icon · size-4", target: `${R} > button > svg:last-child` },
      { name: "Menu", description: "Shared Menu panel, no AI tint", token: "bg-surface-raised · border-border-subtle · rounded-large", target: `${R} > div` },
      { name: "Option", description: "One transformation; runs on press", token: "text-body-2-regular text-text-primary", target: `${R} [role=menuitem]` },
      { name: "Option icon", description: "Plain icon in the text role colour", token: "text-icon-secondary · size-4", target: `${R} [role=menuitem] svg` },
    ],
  },

  "ai-generate": {
    example: (
      <GenerateButton>
        <span>Generate summary</span>
      </GenerateButton>
    ),
    parts: [
      { name: "Container", description: "The only AI control that is gold at rest. One per view", token: "bg-ai-accent · rounded-large · h-12 md:h-13", target: R },
      { name: "Sparkle", description: "Becomes loading dots while generating", token: "text-icon-on-ai · size-5", target: `${R} > svg` },
      { name: "Label", description: "Generate, or a specific verb; Generating… while busy", token: "text-body-1-regular text-icon-on-ai", target: `${R} > span` },
    ],
  },

  "ai-ai-assisted-input": {
    example: (
      <AiAssistedInput className="w-100" label="Deal summary" status="suggested" defaultValue="Enterprise renewal, 3-year term, legal review open." />
    ),
    parts: [
      { name: "Label", description: "Field name, always visible", token: "text-label-3-medium text-text-secondary", target: `${R} > label` },
      { name: "Field", description: "Text input frame; focus and generating use the focus border", token: "bg-surface-primary · border-border-default · rounded-small", target: `${R} > div` },
      { name: "Value", description: "Generated text stays editable; grows with its content", token: "text-body-1-regular text-text-primary", target: `${R} textarea` },
      { name: "Sparkle trigger", description: "Drafts or improves the value; dots while generating", token: "text-ai-icon · hover bg-ai-surface-mid", target: `${R} button` },
      { name: "Helper", description: "Hint at rest, AI provenance after a suggestion, error when invalid", token: "text-caption-1-medium text-text-tertiary", target: `${R} > :last-child` },
    ],
  },

  "ai-autofill": {
    example: (
      <Autofill className="w-110" title="New deal" status="filling" onAutofill={noop}>
        <AiAssistedInput label="Company" status="generating" />
        <AiAssistedInput label="Deal value" status="generating" />
      </Autofill>
    ),
    parts: [
      { name: "Form section", description: "Busy while filling", token: "aria-busy · gap-4", target: R },
      { name: "Title", description: "Name of the form being filled", token: "text-heading-4-semibold text-text-primary", target: `${R} h3` },
      { name: "Trigger", description: "Autofill from CRM, then Autofilling…, then Autofilled", token: "AiActionButton outline → filled", target: `${R} header button` },
      { name: "Status chip", description: "Says where the values come from, only while filling", token: "ReasoningStatus chip · bg-ai-surface-mid", target: `${R} > [role=status]` },
      { name: "Fields", description: "AI-assisted inputs driven by the same status; values stay editable", token: "AiAssistedInput · gap-3", target: `${R} > div:last-child` },
    ],
  },

  "ai-reasoning-status-indicator": {
    example: <ReasoningStatus variant="chip">Reading the deal record…</ReasoningStatus>,
    parts: [
      { name: "Chip", description: "Standalone form; the inline form drops the surface", token: "bg-ai-surface-mid · rounded-full · h-6", target: R },
      { name: "Dot grid", description: "Travelling dots mark it live; no accent dot needed", token: "text-ai-icon", target: `${R} > span:first-child` },
      { name: "Status", description: "What is happening now, announced politely", token: "text-label-2-medium .ai-shimmer-text", target: `${R} > span:last-child` },
    ],
  },

  "ai-thinking-processing": {
    example: (
      <Thinking className="w-120" duration={6} defaultExpanded>
        <p>Checked the Acme Corp deal stage, the last three emails and two open tasks.</p>
      </Thinking>
    ),
    parts: [
      { name: "Summary", description: "Thought for N seconds once done; Agent Thinking while processing", token: "text-label-2-medium text-text-secondary", target: `${R} > button` },
      { name: "Icon", description: "Neutral brain glyph, no gold once done", token: "text-icon-secondary · size-4", target: `${R} > button > svg:first-child` },
      { name: "Chevron", description: "Turns over when expanded. Collapsed by default", token: "text-icon-secondary", target: `${R} > button > svg:last-child` },
      { name: "Reasoning", description: "The steps behind the answer, behind a start rule", token: "border-s-2 border-border-default · text-body-2-regular text-text-secondary", target: `${R} > div` },
    ],
  },

  "ai-generation-progress": {
    example: (
      <GenerationProgress className="w-80" activeIndex={2} steps={["Reading the deal record", "Searching emails", "Drafting the summary", "Formatting"]} />
    ),
    parts: [
      { name: "Container", description: "Named stages for a longer generation", token: "bg-surface-secondary · border-border-subtle · rounded-large", target: R },
      { name: "Done step", description: "Success check, secondary text", token: "bg-status-success-surface · text-status-success-icon", target: `${R} > li:first-child > span` },
      { name: "Active step", description: "The only step that uses the gold accent", token: "text-ai-text · aria-current=step", target: `${R} > li[aria-current=step]` },
      { name: "Accent dot", description: "Static marker for the active step", token: "bg-ai-accent · size-2.5", target: `${R} > li[aria-current=step] > span:first-child > span` },
      { name: "Live dots", description: "Carry the motion beside the active label", token: "LoadingDots · text-ai-icon", target: `${R} > li[aria-current=step] > span:nth-child(2)` },
      { name: "Pending step", description: "Quiet ring, not started", token: "border-[1.5px] border-border-strong", target: `${R} > li:last-child > span` },
    ],
  },

  "ai-streaming-response-partial-response": {
    example: (
      <StreamingResponse className="w-120" status="Writing…" showCursor>
        Acme is in Negotiation at $48,000. The last touchpoint
      </StreamingResponse>
    ),
    parts: [
      { name: "Response", description: "Fills the answer column; hide Message Actions while streaming", token: "gap-1", target: R },
      { name: "Partial text", description: "Arrives a line at a time; omitted while connecting", token: "text-body-1-regular text-text-primary", target: `${R} p` },
      { name: "Cursor", description: "Gold growing edge (Partial Response)", token: "bg-ai-accent · w-0.5", target: `${R} p span` },
      { name: "Status line", description: "Connecting…, then what it is doing", token: "ReasoningStatus · text-ai-text", target: `${R} > [role=status]` },
    ],
  },

  "ai-stop-generation": {
    example: (
      <div className="flex items-center gap-3">
        <StopGenerationButton />
        <StopGenerationButton iconOnly />
        <p className="text-caption-1-medium text-text-tertiary">Press Esc to stop</p>
      </div>
    ),
    parts: [
      { name: "Pill", description: "Labelled form near a streaming answer. Only rendered while generating", token: "bg-action-neutral · rounded-full · h-8", target: `${R} > button:first-child` },
      { name: "Stop glyph", description: "Filled square", token: "text-icon-button-neutral · size-3.5", target: `${R} > button:first-child > svg` },
      { name: "Icon only", description: "36 circle that takes the Send slot in the composer", token: "bg-action-neutral · size-9", target: `${R} > button:nth-child(2)` },
      { name: "Esc hint", description: "Pair with a keyboard hint in the surrounding surface", token: "text-caption-1-medium text-text-tertiary", target: `${R} > p` },
    ],
  },

  "ai-response-error": {
    example: <ResponseError className="w-120" type="rate-limited" onRetry={noop} />,
    parts: [
      { name: "Error", description: "Inline in place of the answer, not a card", token: "role=alert · gap-1", target: R },
      { name: "Icon", description: "Error mark", token: "text-status-error-icon · size-4.5", target: `${R} > p:first-child > svg` },
      { name: "Message", description: "What went wrong, in plain words", token: "text-body-1-regular text-status-error-text", target: `${R} > p:first-child` },
      { name: "Guidance", description: "What to do next. Optional", token: "text-body-2-regular text-text-secondary", target: `${R} > p:nth-child(2)` },
      { name: "Retry", description: "Retry Response control; Try again for filtered answers", token: "text-label-1-medium text-text-link", target: `${R} > button` },
    ],
  },

  "ai-retry-response": {
    example: (
      <div className="flex items-center gap-3">
        <RetryButton />
        <RetryButton isRetrying />
      </div>
    ),
    parts: [
      { name: "Control", description: "Compact inline link-style button", token: "text-label-1-medium text-text-link · h-6 · rounded-small", target: `${R} > button:first-child` },
      { name: "Refresh icon", description: "Leads the label", token: "size-4", target: `${R} > button:first-child > svg` },
      { name: "Retrying", description: "Blocks presses and goes secondary", token: "data-pending · text-text-secondary", target: `${R} > button:last-child` },
      { name: "Dots", description: "Replace the icon while retrying", token: "LoadingDots", target: `${R} > button:last-child > span` },
    ],
  },

  "ai-regenerate-response": {
    example: (
      <div className="flex items-center gap-3">
        <VersionSwitcher current={2} total={3} onChange={noop} />
        <RegenerateButton isRegenerating />
      </div>
    ),
    parts: [
      { name: "Version switcher", description: "Shown once an answer has more than one version", token: "gap-0.5", target: `${R} [role=group]` },
      { name: "Previous", description: "Disabled on the first version", token: "IconButton sm · text-icon-secondary", target: '[aria-label="Previous version"]' },
      { name: "Count", description: "Current of total", token: "text-label-3-medium text-text-secondary tabular-nums", target: `${R} [role=group] > span` },
      { name: "Next", description: "Disabled on the last version", token: "IconButton sm · text-icon-secondary", target: '[aria-label="Next version"]' },
      { name: "Regenerate", description: "24px ghost icon button; disabled while regenerating", token: "text-icon-secondary · hover text-icon-primary", target: "[aria-label=Regenerate]" },
      { name: "Regenerating", description: "Dots and label while a new version is made", token: "text-label-2-medium text-text-secondary", target: `${R} [role=status]` },
    ],
  },

  "ai-response-interruption": {
    example: (
      <ResponseInterruption className="w-120" onContinue={noop} onRegenerate={noop}>
        <p>Acme is in Negotiation at $48,000. The last touchpoint was</p>
      </ResponseInterruption>
    ),
    parts: [
      { name: "Partial answer", description: "What arrived before the stop stays visible", token: "text-body-1-regular text-text-primary", target: `${R} > div` },
      { name: "Notice", description: "You stopped this answer", token: "text-body-2-regular text-text-secondary", target: `${R} > p > span:first-child` },
      { name: "Stop icon", description: "Neutral, not an error", token: "text-icon-secondary · size-3.5", target: `${R} > p svg` },
      { name: "Continue", description: "Resumes from where it stopped", token: "text-body-2-regular text-text-link underline", target: `${R} > p > span:last-child > button:first-child` },
      { name: "Regenerate", description: "Starts the answer over", token: "text-body-2-regular text-text-link underline", target: `${R} > p > span:last-child > button:last-child` },
    ],
  },

  "ai-response-completion": {
    example: (
      <ResponseCompletion className="w-120" state="complete" actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>
        <p>Acme Corp is in Negotiation at $48,000, with a close date of 20 Dec.</p>
      </ResponseCompletion>
    ),
    parts: [
      { name: "Answer", description: "The finished response", token: "text-body-1-regular text-text-primary", target: `${R} > div:first-child` },
      { name: "Message actions", description: "Settle in after a brief Done check", token: "MessageActions", target: `${R} > div:last-child > div` },
      { name: "Timestamp", description: "When the answer finished", token: "text-caption-1-medium text-text-tertiary", target: `${R} > div:last-child > div > span:first-child` },
      { name: "Disclaimer", description: "AI Assistant can make mistakes. Check important details", token: "text-caption-1-medium text-text-tertiary", target: `${R} > div:last-child > p` },
    ],
    note: "The completing state shows a success Done check for about a second before the actions replace it.",
  },

  "ai-message-actions": {
    example: <MessageActions timestamp="10:42" onCopy={noop} onRegenerate={noop} onShare={noop} onReadAloudChange={noop} />,
    parts: [
      { name: "Row", description: "Beneath an assistant message; hidden while streaming", token: "gap-2", target: R },
      { name: "Timestamp", description: "Leads on assistant rows, trails on user rows", token: "text-caption-1-medium text-text-tertiary", target: `${R} > span:first-child` },
      { name: "Copy", description: "Flips to a success check for 2s", token: "IconButton sm ghost", target: "[aria-label=Copy]" },
      { name: "Regenerate", description: "Makes a new version", token: "text-icon-secondary", target: "[aria-label=Regenerate]" },
      { name: "Share", description: "Menu: Copy link, Email, Slack", token: "IconButton sm ghost", target: "[aria-label=Share]" },
      { name: "Read aloud", description: "Idle, then a spinner, then Stop while playing", token: "IconButton sm · playing bg-action-neutral", target: '[aria-label="Read aloud"]' },
    ],
  },

  "ai-context-chip-attachment": {
    example: (
      <div className="flex items-center gap-3">
        <ContextChip type="deal" label="Acme Corp — Enterprise" onRemove={noop} />
        <Attachment name="Proposal.pdf" meta="1.2 MB" onRemove={noop} />
        <VoiceIndicator status="transcribing" />
      </div>
    ),
    parts: [
      { name: "Context chip", description: "A CRM record attached as context; read only (26) once sent", token: "bg-surface-secondary · border-border-subtle · rounded-small · h-7.5", target: `${R} > span:first-child` },
      { name: "Record icon", description: "Deal, contact, company, task, email or meeting", token: "text-icon-secondary · size-3.5", target: `${R} > span:first-child > svg` },
      { name: "Remove", description: "Editable mode only", token: "text-icon-secondary · size-5", target: `${R} > span:first-child > button` },
      { name: "Attachment", description: "File row; error states use status error tokens", token: "bg-surface-secondary · border-border-subtle · rounded-default · w-58", target: `${R} > span:nth-child(2)` },
      { name: "File tile", description: "Type glyph", token: "bg-surface-tertiary · rounded-small · size-7", target: `${R} > span:nth-child(2) > span:first-child` },
      { name: "Meta", description: "Size, upload progress or the error", token: "text-caption-1-medium text-text-tertiary", target: `${R} > span:nth-child(2) > span:nth-child(2) > span:last-child` },
      { name: "Voice indicator", description: "Transcribing chip; listening shows a gold waveform", token: "bg-ai-surface-mid · border-ai-border · rounded-full", target: `${R} > [role=status]` },
    ],
  },

  "ai-prompt-input": {
    example: (
      <div className="w-140">
        <PromptInput
          value="Summarize the Acme deal and draft a follow-up"
          onChange={noop}
          onSubmit={noop}
          onAttach={noop}
          onMention={noop}
          onCamera={noop}
          onMicPress={noop}
          context={<ContextChip type="deal" label="Acme Corp — Enterprise" onRemove={noop} />}
        />
      </div>
    ),
    parts: [
      { name: "Composer", description: "Drop target too; a gold rim travels the border while generating", token: "bg-surface-raised · border-border-default · rounded-large", target: `${R} > div > div:first-child` },
      { name: "Context", description: "Editable context chips and attachments above the text", token: "ContextChip · Attachment", target: `${R} > div > div:first-child > div:first-child` },
      { name: "Tools", description: "Attach, mention, photo; collapse to one + under 448px", token: "text-icon-secondary · size-9", target: '[aria-label="Attach files"]' },
      { name: "Message", description: "Grows to a max height, then scrolls. Enter sends", token: "text-body-1-regular text-text-primary", target: `${R} textarea` },
      { name: "Dictate", description: "Starts voice input", token: "text-icon-secondary", target: "[aria-label=Dictate]" },
      { name: "Send", description: "Disabled when empty; becomes Stop while generating", token: "bg-action-primary · rounded-default · size-9", target: '[aria-label="Send message"]' },
      { name: "Helper", description: "Keyboard hint, or the error line", token: "text-body-3-regular text-text-tertiary", target: `${R} > div > p` },
    ],
  },

  "ai-user-message": {
    example: (
      <UserMessage className="w-120" timestamp="10:41" onCopy={noop} context={<ContextChip type="deal" label="Acme Corp — Enterprise" />}>
        What&apos;s the latest on <Mention>Acme Corp</Mention>?
      </UserMessage>
    ),
    parts: [
      { name: "Bubble", description: "End-aligned, max 80% of the column", token: "bg-surface-secondary · rounded-large · px-4 py-3", target: `${R} > div:first-child` },
      { name: "Context", description: "Read-only chips and attachments above the text", token: "ContextChip read only", target: `${R} > div:first-child > div:first-child > span` },
      { name: "Text", description: "Long messages clamp behind Show more", token: "text-body-1-regular text-text-primary", target: `${R} > div:first-child > div:last-child` },
      { name: "Mention", description: "@record inside the text", token: "text-text-brand", target: `${R} > div:first-child > div:last-child > span` },
      { name: "Meta row", description: "Copy appears on hover or focus; Sending and Not sent replace it", token: "MessageActions type=user", target: `${R} > div:last-child` },
      { name: "Timestamp", description: "When it was sent", token: "text-caption-1-medium text-text-tertiary", target: `${R} > div:last-child > span:last-child` },
    ],
  },

  "ai-assistant-message": {
    example: (
      <AssistantMessage className="w-120" thinking={<Thinking duration={4} />} actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>
        {ANSWER_P}
      </AssistantMessage>
    ),
    parts: [
      { name: "Thinking", description: "Sits above the answer; collapsed once done", token: "Thinking", target: `${R} > div:first-child` },
      { name: "Answer", description: "No bubble, full reading column", token: "text-body-1-regular text-text-primary", target: `${R} > div:nth-child(2)` },
      { name: "Citation", description: "Superscript number that links to its source", token: "text-caption-1-medium text-text-secondary", target: `${R} a[aria-label^=Source]` },
      { name: "Message actions", description: "Only when complete", token: "MessageActions", target: `${R} > div:last-child > div` },
      { name: "Disclaimer", description: "Only when complete", token: "text-caption-1-medium text-text-tertiary", target: `${R} > div:last-child > p` },
    ],
    note: "Streaming, stopped, error and regenerating states swap the answer for Streaming Response, Response Interruption, Response Error or a status line.",
  },

  "ai-action-card": {
    example: (
      <ActionCard className="w-105" type="update-deal" onApprove={noop} onEdit={noop} onDismiss={noop}>
        <ActionCardChange label="Stage" from="Proposal" to="Negotiation" />
      </ActionCard>
    ),
    parts: [
      { name: "Card", description: "A CRM change the assistant proposes; error edge when failed", token: "bg-surface-raised · border-border-subtle · rounded-large · shadow-ai-1", target: R },
      { name: "Type icon", description: "Update deal, create task, draft email and more", token: "text-icon-secondary · size-4", target: `${R} header > svg` },
      { name: "Title", description: "Type name over Proposed by AI Assistant", token: "text-label-1-medium text-text-primary", target: `${R} header > span` },
      { name: "Change", description: "Label, from, arrow, to", token: "text-body-2-regular · to in text-text-brand", target: `${R} > div > div` },
      { name: "Footer", description: "Approve and Edit; becomes Applying…, Applied + Undo, or Retry", token: "border-t border-border-subtle", target: `${R} footer` },
      { name: "Dismiss", description: "Ghost, at the end", token: "Button sm ghost", target: `${R} footer > button` },
    ],
  },

  "ai-thread": {
    example: (
      <Thread className="w-120" current={2} total={3} onVersionChange={noop} defaultExpanded>
        <AssistantMessage disclaimer={null}>{ANSWER_P}</AssistantMessage>
      </Thread>
    ),
    parts: [
      { name: "Header", description: "Slim bar; the whole thread when collapsed", token: "bg-surface-secondary · rounded-default · h-8", target: `${R} > div:first-child` },
      { name: "Branch icon", description: "Marks a regenerated answer", token: "text-icon-secondary · size-4", target: `${R} > div:first-child > svg` },
      { name: "Count", description: "N versions. Use only with more than one", token: "text-label-2-medium text-text-primary", target: `${R} > div:first-child > span:first-of-type` },
      { name: "Version switcher", description: "Moves between versions", token: "VersionSwitcher", target: `${R} [role=group]` },
      { name: "Toggle", description: "Shows or hides the active version", token: "text-icon-secondary · size-6", target: '[aria-label="Show version"]' },
      { name: "Connector", description: "Start rule beside the active version, no tinted surface", token: "border-s-2 border-ai-border", target: `${R} > div:last-child` },
    ],
  },

  "ai-follow-up-suggestions": {
    example: (
      <FollowUpSuggestions
        className="w-100"
        onSelect={noop}
        onDismiss={noop}
        suggestions={[
          { id: "a", question: "What's blocking legal review?" },
          { id: "b", question: "Draft the follow-up email to Dana" },
          { id: "c", question: "Compare with similar won deals" },
        ]}
      />
    ),
    parts: [
      { name: "Label", description: "Suggested next", token: "text-caption-1-medium text-text-secondary", target: `${R} > p` },
      { name: "Row", description: "Two to three, under the latest answer only", token: "bg-surface-secondary · border-border-subtle · rounded-default · h-9", target: `${R} li` },
      { name: "Arrow", description: "Marks a follow-up, never a CRM icon", token: "text-icon-secondary · size-4", target: `${R} li svg` },
      { name: "Question", description: "Asked as a new turn on press", token: "text-body-2-regular text-text-primary", target: `${R} li > button > span` },
      { name: "Dismiss", description: "Removes just that row", token: "text-icon-tertiary · size-6", target: `${R} li > button:last-child` },
    ],
  },

  "ai-suggested-prompts": {
    example: (
      <div className="w-150">
        <SuggestedPrompts prompts={PROMPTS} onSelect={noop} />
      </div>
    ),
    parts: [
      { name: "Grid", description: "Four across on desktop, three on mobile; chip variant wraps", token: "grid gap-2", target: `${R} > ul` },
      { name: "Card", description: "Sends the prompt on press; no selected state", token: "bg-surface-secondary · border-border-subtle · rounded-large · shadow-ai-1", target: `${R} li > button` },
      { name: "Icon", description: "Muted, says what the prompt is about", token: "text-icon-secondary · size-4", target: `${R} li svg` },
      { name: "Prompt", description: "The words that will be sent", token: "text-body-2-medium text-text-primary", target: `${R} li button > span > span:first-child` },
      { name: "Hint", description: "Short context. Optional", token: "text-caption-1-medium text-text-tertiary", target: `${R} li button > span > span:last-child` },
    ],
  },

  "ai-conversation-history": {
    example: (
      <div className="w-72">
        <ConversationHistory
          pinned={[{ id: "p1", title: "Q4 pipeline review" }]}
          recent={[
            { id: "r1", title: "Acme renewal follow-up" },
            { id: "r2", title: "Prep for Northwind QBR" },
          ]}
          activeId="r1"
          onSelect={noop}
          onRename={noop}
          onDelete={noop}
        />
      </div>
    ),
    parts: [
      { name: "List", description: "Pinned, then Recent; no date grouping", token: "gap-1", target: `${R} > nav` },
      { name: "Group label", description: "Pinned or Recent", token: "text-caption-1-medium text-text-tertiary", target: `${R} h3` },
      { name: "Row", description: "One-line title; hover tint", token: "rounded-small · h-8 · text-label-2-medium text-text-secondary", target: `${R} li > div` },
      { name: "Active row", description: "The open conversation", token: "bg-surface-secondary · text-text-primary · aria-current=page", target: `${R} [aria-current=page]` },
      { name: "More", description: "Rename, pin, share, delete; shown on hover or when active", token: "text-icon-secondary · size-6", target: `${R} [aria-current=page] + button` },
    ],
  },

  "ai-chat-container": {
    example: (
      <div className="h-110">
        <ChatContainer
          context="side-panel"
          subtitle="Acme Corp — Enterprise"
          onClose={noop}
          onNewChat={noop}
          composer={<PromptInput value="" onChange={noop} onSubmit={noop} onAttach={noop} hint={null} />}
        >
          <DateDivider label="Today" />
          <UserMessage timestamp="10:41">What&apos;s the latest on Acme?</UserMessage>
        </ChatContainer>
      </div>
    ),
    parts: [
      { name: "Panel", description: "Full page (720 column), side panel (400) or mobile", token: "bg-surface-primary · border-s border-border-subtle · w-100", target: `${R} > section` },
      { name: "Header", description: "Fixed; title over the conversation subtitle", token: "h-14 · border-b border-border-subtle", target: `${R} header` },
      { name: "Title", description: "AI Assistant", token: "text-label-1-medium text-text-primary", target: `${R} h2` },
      { name: "Header actions", description: "History, new chat, close", token: "IconButton sm", target: `${R} header > span:last-child` },
      { name: "Date divider", description: "Day label between rules", token: "bg-border-default · text-caption-1-medium text-text-tertiary", target: `${R} [role=separator]` },
      { name: "Messages", description: "Scrolling polite log; Jump to latest appears when scrolled up", token: "role=log · py-4", target: `${R} [role=log]` },
      { name: "Composer", description: "Docked Prompt Input", token: "border-t border-border-subtle", target: `${R} footer` },
    ],
  },
};
