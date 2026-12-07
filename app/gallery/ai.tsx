"use client";

import { useState, type ReactNode } from "react";
import { RiBarChartLine, RiCalendarLine, RiMailLine, RiTeamLine } from "@remixicon/react";
import { AiActionButton, aiActions, type AiActionKey } from "@/components/ai/ai-action-button";
import { AiAssistedInput, type AiAssistedInputStatus } from "@/components/ai/ai-assisted-input";
import { ActionCard, ActionCardChange, type ActionCardState } from "@/components/ai/action-card";
import { AnswerTable } from "@/components/ai/answer-table";
import { AssistantMessage } from "@/components/ai/assistant-message";
import { Attachment } from "@/components/ai/attachment";
import { Autofill, type AutofillStatus } from "@/components/ai/autofill";
import { ChatContainer, DateDivider } from "@/components/ai/chat-container";
import { CodeBlock } from "@/components/ai/code-block";
import { ContextChip } from "@/components/ai/context-chip";
import { ConversationHistory } from "@/components/ai/conversation-history";
import { FollowUpSuggestions } from "@/components/ai/follow-up-suggestions";
import { GenerateButton } from "@/components/ai/generate-button";
import { GenerationProgress } from "@/components/ai/generation-progress";
import { MessageActions, type ReadAloudState } from "@/components/ai/message-actions";
import { PromptInput } from "@/components/ai/prompt-input";
import { ReasoningStatus } from "@/components/ai/reasoning-status";
import { RegenerateButton, VersionSwitcher } from "@/components/ai/regenerate";
import { ResponseCompletion } from "@/components/ai/response-completion";
import { ResponseError, type ResponseErrorType } from "@/components/ai/response-error";
import { ResponseInterruption } from "@/components/ai/response-interruption";
import { RetryButton } from "@/components/ai/retry-button";
import { Citation, InlineCode, SourceList } from "@/components/ai/source";
import { StopGenerationButton } from "@/components/ai/stop-generation";
import { StreamingResponse } from "@/components/ai/streaming-response";
import { SuggestedPrompts, type SuggestedPrompt } from "@/components/ai/suggested-prompts";
import { AiChatDemo } from "@/components/ai/ai-chat-demo";
import { Button } from "@/components/base/buttons/button";
import { AgentThinking } from "@/components/ai/agent-thinking";
import { AgentLog, useRevealTicker, type AgentStep } from "@/components/ai/agent-log";
import { StreamedText } from "@/components/ai/streamed-text";
import { Thinking } from "@/components/ai/thinking";
import { Thread } from "@/components/ai/thread";
import { TransformMenu } from "@/components/ai/transform-menu";
import { UserMessage, Mention } from "@/components/ai/user-message";
import { VoiceIndicator } from "@/components/ai/voice-indicator";
import { Section } from "./section";


const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-wrap items-center gap-3">{children}</div>;
const Col = ({ children }: { children: ReactNode }) => <div className="flex max-w-180 flex-col gap-6">{children}</div>;
const Caption = ({ children }: { children: ReactNode }) => <p className="text-caption-1-medium text-text-tertiary">{children}</p>;

const noop = () => {};

const PROMPTS: SuggestedPrompt[] = [
  { id: "1", icon: RiBarChartLine, prompt: "Summarize my pipeline", hint: "Stage totals and risks" },
  { id: "2", icon: RiMailLine, prompt: "Draft a follow-up email", hint: "For the Acme deal" },
  { id: "3", icon: RiCalendarLine, prompt: "Prep for today's meetings", hint: "Notes and open items" },
  { id: "4", icon: RiTeamLine, prompt: "Who needs attention?", hint: "Contacts gone quiet" },
];

const SOURCES = [
  { title: "Re: Acme renewal terms", meta: "Email · 2 days ago", type: "email" as const, href: "#" },
  { title: "Acme Corp — Enterprise", meta: "Deal · Negotiation", type: "deal" as const, href: "#" },
  { title: "Discovery call notes", meta: "Call · 14 Nov", type: "call" as const, href: "#" },
  { title: "Q3 pricing sheet", meta: "Document · access removed", type: "document" as const, href: "#", isDisabled: true },
];

const NOTES =
  "Call with Dana Lee and Marco Ruiz, 14 Nov. They want a 3-year term at the current $48,000 a year, with a 5% cap on renewals. " +
  "Legal needs our updated DPA before they sign; Marco owns that on their side. " +
  "Procurement asked whether we can split invoicing across two cost centres. I said I would check with finance. " +
  "Security review is done. They flagged SSO for the 40 field reps as a must-have for Q1. " +
  "Dana mentioned Globex is also evaluating us, so a reference call could help. " +
  "Next step: send the revised order form by Friday and book a 30-minute call with their legal team. " +
  "Risks: budget sign-off moves to the CFO above $50,000, and their fiscal year closes 31 Jan. " +
  "Open questions: onboarding timeline, sandbox access for their admins, and whether the 5% cap applies to add-on seats.";

const ANSWER = (
  <>
    <p className="text-body-1-regular text-text-primary">
      Acme Corp is in <strong>Negotiation</strong> at <span className="tabular-nums">$48,000</span>. The last touchpoint was a
      pricing email from Dana Lee two days ago<Citation index={1} />, and the deal record shows a close date of 20 Dec
      <Citation index={2} />. Use the <InlineCode>renewal_q1</InlineCode> template for the follow-up.
    </p>
    <ul className="list-disc ps-5 text-body-1-regular text-text-primary">
      <li>Legal review is still open</li>
      <li>Champion: Dana Lee, VP Operations</li>
    </ul>
  </>
);


const LOG_STEPS = [
  { label: "Searched open deals", detail: "42 deals" },
  { label: "Read the last 3 emails", detail: "Dana Lee" },
  { label: "Checked the close date", detail: "20 Dec" },
  { label: "Drafting the answer" },
];
const STREAM =
  "Acme Corp is in Negotiation at $48,000, with a close date of 20 Dec.\n" +
  "Legal review is still open; Marco Ruiz owns it on their side.\n" +
  "Send the revised order form by Friday and book 30 minutes with their legal team.";

function LiveDemos() {
  const [run, setRun] = useState(0);
  const revealed = useRevealTicker({ total: LOG_STEPS.length + 1, resetKey: run, stepInterval: 900 });
  const steps: AgentStep[] = LOG_STEPS.map((s, i) => ({
    id: String(i),
    ...s,
    status: i < revealed - 1 ? "done" : i === revealed - 1 ? (revealed > LOG_STEPS.length ? "done" : "running") : "pending",
  }));
  const words = STREAM.split(/(\s+)/);
  const shown = useRevealTicker({ total: words.length, resetKey: run, stepInterval: 30, startDelay: 600 });
  return (
    <>
      <Section title="Agent thinking">
        <Row>
          <AgentThinking label="Thinking" />
          <AgentThinking label="Searching deals" variant="spin" tone="ai" />
          <AgentThinking label="Reading emails" tone="subtle" showTimer={false} />
          <AgentThinking label="Static label" shimmer={false} />
        </Row>
        <Caption>3×3 dot grid (wave or spin), a highlight passing over the label, and an elapsed timer. Freezes under reduced motion</Caption>
      </Section>
      <Section title="Agent log">
        <Col>
          <AgentLog steps={steps} title={revealed > LOG_STEPS.length ? "Worked for 4s" : undefined} />
          <Row>
            <Button variant="secondary" size="sm" onPress={() => setRun((n) => n + 1)}>
              Replay
            </Button>
          </Row>
        </Col>
        <Caption>Steps grow in one at a time while the guide draws itself; the running step shimmers, finished steps go quiet</Caption>
      </Section>
      <Section title="Streamed text">
        <Col>
          <StreamedText text={words.slice(0, shown).join("")} isStreaming={shown < words.length} />
        </Col>
        <Caption>Animates per line, never per word: a line softens in once, then only grows</Caption>
      </Section>
    </>
  );
}

function Composer() {
  const [value, setValue] = useState("");
  return <PromptInput value={value} onChange={setValue} onSubmit={() => setValue("")} onAttach={noop} onMention={noop} onMicPress={noop} />;
}

export default function AiGallery() {
  const [aiStatus, setAiStatus] = useState<AiAssistedInputStatus>("idle");
  const [autofill, setAutofill] = useState<AutofillStatus>("idle");
  const [version, setVersion] = useState(2);
  const [readAloud, setReadAloud] = useState<ReadAloudState>("idle");
  const [prompt, setPrompt] = useState("Summarize the Acme deal and draft a follow-up");
  const [suggestions, setSuggestions] = useState([
    { id: "a", question: "What's blocking legal review?" },
    { id: "b", question: "Draft the follow-up email to Dana" },
    { id: "c", question: "Compare with similar won deals" },
    { id: "d", question: "Forecast next quarter (needs Q3 data)", isDisabled: true },
  ]);
  const [completion, setCompletion] = useState<"completing" | "complete">("completing");

  const runAutofill = () => {
    setAutofill("filling");
    setTimeout(() => setAutofill("filled"), 1500);
  };
  const fieldStatus: AiAssistedInputStatus = autofill === "filling" ? "generating" : autofill === "filled" ? "suggested" : "idle";

  return (
    <div className="flex flex-col gap-12 p-8">
      <Section title="AI chat (interactive)">
        <AiChatDemo />
        <Caption>Everything together: thinking, agent log, streamed answer, working actions and the composer's busy rim. Stop works at any stage</Caption>
      </Section>
      <LiveDemos />
      <Section title="AI Action Button">
        {(["filled", "outline", "ghost"] as const).map((a) => (
          <Row key={a}>
            {(["sm", "md", "lg"] as const).map((s) => (
              <AiActionButton key={s} appearance={a} size={s}>
                Ask AI
              </AiActionButton>
            ))}
            <AiActionButton appearance={a} isLoading>
              Ask AI
            </AiActionButton>
            <AiActionButton appearance={a} isDisabled>
              Ask AI
            </AiActionButton>
            <AiActionButton appearance={a} iconOnly>
              Ask AI
            </AiActionButton>
          </Row>
        ))}
      </Section>

      <Section title="AI Actions (configurations)">
        <Row>
          {(Object.keys(aiActions) as AiActionKey[]).map((k) => (
            <AiActionButton key={k} appearance="outline" icon={aiActions[k].icon}>
              {aiActions[k].label}
            </AiActionButton>
          ))}
        </Row>
      </Section>

      <Section title="Transform">
        <Row>
          <TransformMenu onAction={noop} />
          <TransformMenu onAction={noop} appearance="filled" size="sm" />
          <TransformMenu onAction={noop} isDisabled />
        </Row>
      </Section>

      <Section title="Generate">
        <Row>
          <GenerateButton />
          <GenerateButton isGenerating />
          <GenerateButton isDisabled />
        </Row>
      </Section>

      <Section title="AI-assisted Input">
        <div className="grid max-w-180 gap-6 md:grid-cols-2">
          <AiAssistedInput
            label="Deal summary"
            placeholder="Describe the deal"
            status={aiStatus}
            onGenerate={() => {
              setAiStatus("generating");
              setTimeout(() => setAiStatus("suggested"), 1500);
            }}
          />
          <AiAssistedInput label="Deal summary" status="generating" />
          <AiAssistedInput label="Deal summary" status="suggested" defaultValue="Enterprise renewal, 3-year term, legal review open." />
          <AiAssistedInput label="Deal summary" error="Couldn't draft this. Try again." isInvalid />
          <AiAssistedInput label="Deal summary" placeholder="Describe the deal" isDisabled />
        </div>
      </Section>

      <Section title="Autofill">
        <div className="max-w-120">
          <Autofill title="New deal" status={autofill} onAutofill={runAutofill}>
            <AiAssistedInput label="Company" status={fieldStatus} defaultValue={autofill === "filled" ? "Acme Corp" : undefined} />
            <AiAssistedInput label="Deal value" status={fieldStatus} defaultValue={autofill === "filled" ? "$48,000" : undefined} />
          </Autofill>
          <Autofill title="Closed deal" status="idle" onAutofill={noop} isDisabled className="mt-8">
            <AiAssistedInput label="Company" isDisabled />
          </Autofill>
        </div>
      </Section>

      <Section title="Reasoning Status Indicator">
        <Row>
          <ReasoningStatus>Searching deals…</ReasoningStatus>
          <ReasoningStatus variant="chip">Reading the deal record…</ReasoningStatus>
        </Row>
      </Section>

      <Section title="Thinking / Processing">
        <Col>
          <Thinking isProcessing status="Checking recent emails…" />
          <Thinking duration={6}>
            <p className="text-body-2-regular text-text-secondary">Checked the Acme Corp deal stage, the last three emails and two open tasks.</p>
          </Thinking>
          <Thinking duration={6} defaultExpanded>
            <p className="text-body-2-regular text-text-secondary">Checked the Acme Corp deal stage, the last three emails and two open tasks.</p>
          </Thinking>
        </Col>
      </Section>

      <Section title="Generation Progress">
        <Col>
          {[0, 2, 4].map((i) => (
            <GenerationProgress key={i} activeIndex={i} steps={["Reading the deal record", "Searching emails", "Drafting the summary", "Formatting"]} />
          ))}
        </Col>
      </Section>

      <Section title="Streaming Response / Partial Response">
        <Col>
          <StreamingResponse />
          <StreamingResponse status="Writing…">Acme is in Negotiation at $48,000. The last touchpoint</StreamingResponse>
          <StreamingResponse status="Writing…" showCursor>
            Acme is in Negotiation at $48,000. The last touchpoint
          </StreamingResponse>
        </Col>
      </Section>

      <Section title="Stop Generation">
        <Row>
          <StopGenerationButton iconOnly />
          <StopGenerationButton />
          <StopGenerationButton isDisabled />
          <Caption>Press Esc to stop</Caption>
        </Row>
      </Section>

      <Section title="Response Error">
        <Col>
          {(["generation-failed", "offline", "rate-limited", "content-filtered", "too-long"] as ResponseErrorType[]).map((t) => (
            <ResponseError key={t} type={t} onRetry={noop} />
          ))}
          <ResponseError isRetrying onRetry={noop} />
        </Col>
      </Section>

      <Section title="Retry Response">
        <Row>
          <RetryButton />
          <RetryButton label="Try again" />
          <RetryButton isRetrying />
          <RetryButton isDisabled />
        </Row>
      </Section>

      <Section title="Regenerate Response">
        <Row>
          <RegenerateButton />
          <RegenerateButton isRegenerating />
          <RegenerateButton isDisabled />
          <VersionSwitcher current={version} total={3} onChange={setVersion} />
        </Row>
      </Section>

      <Section title="Response Interruption">
        <Col>
          <ResponseInterruption onContinue={noop} onRegenerate={noop}>
            <p className="text-body-1-regular text-text-primary">Acme is in Negotiation at $48,000. The last touchpoint was</p>
          </ResponseInterruption>
          <ResponseInterruption onContinue={noop} onRegenerate={noop} isDisabled />
        </Col>
      </Section>

      <Section title="Response Completion">
        <Col>
          <Row>
            <AiActionButton appearance="ghost" onPress={() => setCompletion((s) => (s === "complete" ? "completing" : "complete"))}>
              Show {completion === "complete" ? "completing" : "complete"} state
            </AiActionButton>
          </Row>
          <ResponseCompletion state={completion} actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>
            {ANSWER}
          </ResponseCompletion>
        </Col>
      </Section>

      <Section title="Message Actions">
        <Col>
          <MessageActions timestamp="10:42" onCopy={noop} onRegenerate={noop} onShare={noop} readAloud={readAloud} onReadAloudChange={setReadAloud} />
          <MessageActions timestamp="10:42" onRegenerate={noop} versions={{ current: version, total: 3, onChange: setVersion }} />
          <MessageActions timestamp="10:42" isRegenerating onRegenerate={noop} />
          <div className="group/message">
            <Caption>User (hover to reveal Copy)</Caption>
            <MessageActions type="user" timestamp="10:41" onCopy={noop} />
          </div>
        </Col>
      </Section>

      <Section title="Context Chip & Attachment">
        <Row>
          <ContextChip type="deal" label="Acme Corp — Enterprise" onRemove={noop} />
          <ContextChip type="contact" label="Dana Lee" onRemove={noop} />
          <ContextChip type="company" label="Acme Corp" />
          <ContextChip type="task" label="Send proposal" />
          <ContextChip type="email" label="Re: renewal" />
          <ContextChip type="meeting" label="QBR" />
          <ContextChip type="overflow" label={3} />
          <ContextChip type="deal" label="Globex — Renewal" onRemove={noop} isDisabled />
        </Row>
        <Row>
          <Attachment name="Proposal.pdf" meta="1.2 MB" onRemove={noop} />
          <Attachment name="Pricing.xlsx" status="uploading" progress={45} onRemove={noop} />
          <Attachment name="Contract.pdf" status="failed" onRemove={noop} />
          <Attachment name="Deck.pptx" status="too-large" meta="File is over 25 MB" onRemove={noop} />
          <Attachment kind="image" name="Whiteboard" onRemove={noop} />
          <Attachment name="Notes.docx" meta="24 KB" onRemove={noop} isDisabled />
        </Row>
        <Row>
          <VoiceIndicator status="listening" elapsed="0:12" />
          <VoiceIndicator status="transcribing" />
        </Row>
      </Section>

      <Section title="Prompt Input">
        <Col>
          <PromptInput value="" onChange={noop} onSubmit={noop} onAttach={noop} onMention={noop} onCamera={noop} onMicPress={noop} />
          <PromptInput
            value={prompt}
            onChange={setPrompt}
            onSubmit={noop}
            onAttach={noop}
            context={
              <>
                <ContextChip type="deal" label="Acme Corp — Enterprise" onRemove={noop} />
                <ContextChip type="contact" label="Dana Lee" onRemove={noop} />
              </>
            }
            attachments={<Attachment name="Proposal.pdf" meta="1.2 MB" onRemove={noop} />}
          />
          <PromptInput value="Summarize the Acme deal" onChange={noop} onSubmit={noop} isGenerating onStop={noop} />
          <PromptInput value="" onChange={noop} onSubmit={noop} voice="listening" voiceElapsed="0:08" onStopRecording={noop} />
          <PromptInput value="" onChange={noop} onSubmit={noop} voice="transcribing" />
          <PromptInput value="Draft a follow-up" onChange={noop} onSubmit={noop} error={{ type: "send-failed", onRetry: noop }} />
          <PromptInput value="" onChange={noop} onSubmit={noop} error={{ type: "offline" }} />
          <PromptInput value="" onChange={noop} onSubmit={noop} error={{ type: "rate-limited" }} />
          <PromptInput value="" onChange={noop} onSubmit={noop} isDisabled />
        </Col>
      </Section>

      <Section title="User Message">
        <Col>
          <UserMessage timestamp="10:41" onCopy={noop}>
            What&apos;s the latest on <Mention>@Acme Corp</Mention>?
          </UserMessage>
          <UserMessage
            timestamp="10:41"
            context={<ContextChip type="deal" label="Acme Corp — Enterprise" />}
            attachments={<Attachment name="Proposal.pdf" meta="1.2 MB" />}
          >
            Compare this proposal with the deal terms
          </UserMessage>
          <UserMessage status="sending">Draft a follow-up email to Dana Lee</UserMessage>
          <UserMessage status="failed" onRetry={noop}>
            Draft a follow-up email to Dana Lee
          </UserMessage>
          <UserMessage isCollapsible timestamp="10:40">
            {NOTES}
          </UserMessage>
        </Col>
      </Section>

      <Section title="Assistant Message">
        <Col>
          <AssistantMessage
            thinking={<Thinking duration={4} />}
            actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop, onShare: noop }}
          >
            {ANSWER}
            <CodeBlock language="sql" code={"SELECT name, value\nFROM deals\nWHERE stage = 'Negotiation';"} />
            <AnswerTable
              caption="Open deals"
              columns={["Deal", "Stage", "Close date", "Value"]}
              align={["start", "start", "start", "end"]}
              rows={[
                ["Acme Corp", "Negotiation", "20 Dec", "$48,000"],
                ["Globex", "Proposal", "9 Jan", "$22,500"],
                ["Initech", "Discovery", "31 Jan", "$6,800"],
              ]}
            />
            <SourceList sources={SOURCES} />
          </AssistantMessage>
          <AssistantMessage status="streaming" thinking={<Thinking isProcessing status="Searching deals…" />} streamingStatus="Writing…">
            Acme is in Negotiation at
          </AssistantMessage>
          <AssistantMessage status="stopped" onContinue={noop} onRegenerate={noop}>
            <p className="text-body-1-regular text-text-primary">Acme Corp is in Negotiation at $48,000. The last touchpoint was</p>
          </AssistantMessage>
          <AssistantMessage status="error" error={{ type: "generation-failed", onRetry: noop }} />
          <AssistantMessage status="regenerating" />
        </Col>
      </Section>

      <Section title="Action Card">
        <Col>
          {(["pending", "running", "done", "dismissed", "failed"] as ActionCardState[]).map((s) => (
            <ActionCard key={s} type="update-deal" state={s} onApprove={noop} onEdit={noop} onDismiss={noop} onUndo={noop} onRestore={noop} onRetry={noop}>
              <ActionCardChange label="Stage" from="Proposal" to="Negotiation" />
            </ActionCard>
          ))}
          <ActionCard type="draft-email" onApprove={noop} onEdit={noop} onDismiss={noop}>
            <p className="text-body-2-regular text-text-secondary">To Dana Lee · &ldquo;Following up on renewal terms&rdquo;</p>
          </ActionCard>
        </Col>
      </Section>

      <Section title="Thread">
        <Col>
          <Thread current={version} total={3} onVersionChange={setVersion}>
            <AssistantMessage>{ANSWER}</AssistantMessage>
          </Thread>
          <Thread current={version} total={3} onVersionChange={setVersion} defaultExpanded>
            <AssistantMessage>{ANSWER}</AssistantMessage>
          </Thread>
        </Col>
      </Section>

      <Section title="Follow-up Suggestions">
        <Col>
          <FollowUpSuggestions suggestions={suggestions} onSelect={noop} onDismiss={(s) => setSuggestions((all) => all.filter((x) => x.id !== s.id))} />
        </Col>
      </Section>

      <Section title="Suggested Prompts">
        <SuggestedPrompts prompts={PROMPTS} onSelect={noop} />
        <SuggestedPrompts prompts={PROMPTS.map((p) => (p.id === "4" ? { ...p, isDisabled: true } : p))} variant="chip" onSelect={noop} />
      </Section>

      <Section title="Conversation History">
        <div className="w-72">
          <ConversationHistory
            pinned={[{ id: "p1", title: "Q4 pipeline review" }]}
            recent={[
              { id: "r1", title: "Acme renewal follow-up" },
              { id: "r2", title: "Prep for Globex QBR" },
              { id: "r3", title: "Contacts gone quiet this month" },
              { id: "r4", title: "Archived: Initech pilot", isDisabled: true },
            ]}
            activeId="r1"
            onSelect={noop}
            onRename={noop}
            onTogglePin={noop}
            onShare={noop}
            onDelete={noop}
          />
        </div>
      </Section>

      <Section title="Chat Container">
        <Caption>Full page — empty state</Caption>
        <div className="h-140">
          <ChatContainer onOpenHistory={noop} onNewChat={noop} composer={<Composer />}>
            <div className="flex flex-col gap-6 py-10">
              <h3 className="text-heading-2-semibold text-text-primary">Ask about your deals, contacts or pipeline</h3>
              <SuggestedPrompts prompts={PROMPTS} onSelect={noop} />
            </div>
          </ChatContainer>
        </div>
        <Caption>Side panel — generating, scrolled up · closed rail</Caption>
        <div className="flex h-140 gap-6">
          <ChatContainer
            context="side-panel"
            subtitle="Acme Corp — Enterprise"
            onClose={noop}
            onNewChat={noop}
            showJumpToLatest
            onJumpToLatest={noop}
            composer={<PromptInput value="" onChange={noop} onSubmit={noop} isGenerating onStop={noop} />}
          >
            <DateDivider label="Today" />
            <UserMessage timestamp="10:41">What&apos;s the latest on Acme?</UserMessage>
            <AssistantMessage status="streaming" streamingStatus="Writing…">
              Acme is in Negotiation at $48,000. The last touchpoint
            </AssistantMessage>
          </ChatContainer>
          <ChatContainer context="side-panel" isClosed onOpen={noop} composer={null}>
            {null}
          </ChatContainer>
        </div>
        <Caption>Mobile</Caption>
        <div className="h-140 w-full max-w-90 overflow-hidden rounded-large border border-border-subtle">
          <ChatContainer context="mobile" onOpenHistory={noop} composer={<Composer />}>
            <UserMessage timestamp="10:41">Prep me for the Globex QBR</UserMessage>
            <AssistantMessage actions={{ timestamp: "10:42", onCopy: noop, onRegenerate: noop }}>{ANSWER}</AssistantMessage>
          </ChatContainer>
        </div>
      </Section>
    </div>
  );
}
