# AI UI: what BoardUI does, and what we took from it

This is an analysis of BoardUI's AI layer ([github.com/BoardUI/boardui](https://github.com/BoardUI/boardui), `components/application/{agent-chat,agent-thinking,composer-loader,agent-log}`) compared with our `components/ai`. It also lists the changes made from it.

## How BoardUI approaches AI UI

BoardUI treats AI UI as **live states, not static components**. The work goes into how an answer arrives, not into how a finished message looks.

1. **Streaming is animated per line, never per word.**
   - A token arrives as a fragment, so a per-word blur-in plays on "Nego" and then snaps to "Negotiation". That reads as a stutter.
   - Instead, each paragraph mounts once, softens in (opacity, 4px rise, 5px blur over 420ms) and then only grows.
   - Lines are memoised, because they re-render on every token otherwise.
   - The server releases whole words on a steady tick (`smoothStream`), so the text stays even.
2. **"Thinking" is a specific indicator, not a spinner.**
   - A 3×3 dot grid whose light travels: wave (diagonal) or spin (orbit).
   - A label with a slow highlight passing over it.
   - An elapsed-seconds timer.
   - Under reduced motion it freezes on a fixed first frame, which is also the frame the server renders.
3. **The composer shows that it is busy.**
   - A light band orbits the composer's rim while the model works. It is an SVG stroke with `pathLength=1`, so it moves at constant speed around the corners.
   - Toggling it fades over 450ms.
   - Send and Stop share one slot.
4. **Agent steps are a log that draws itself.**
   - Rows grow in one at a time (height from 0, blur 6px → 0, on a soft curve). The row makes room before its text sharpens.
   - A curved tree guide strokes in beside each row.
   - The step in progress shimmers; finished steps go quiet.
   - A shared reveal ticker paces scripted lists.
5. **Honest controls.**
   - Every action works: copy writes to the clipboard, read-aloud uses `speechSynthesis` and is cancelled on unmount, export downloads.
   - The status row shows what is true (provider, model, message count).
   - "A control that looks live and does nothing is worse than no control."
6. **Actions are always mounted.** They are revealed on hover or `focus-within`, so keyboard users can reach them and the layout never shifts.
7. **Reduced motion everywhere.** Every loop has a static fallback, either in CSS or `useReducedMotion`.

## Where we stood

Our AI layer (built from the Figma file) covered more surface than BoardUI's free tier:
- message types and statuses
- sources and citations
- attachments and context chips
- voice
- errors, interruption and versions
- the transform menu, autofill and the AI-assisted input

What it lacked was the **live layer**:
- Streaming text appeared all at once.
- Thinking was three loading dots.
- The composer looked the same while busy.
- Generation Progress was a static checklist.
- There was no working end-to-end flow to see any of it.

## What we built

| New / updated | What it does | From BoardUI | Our changes |
|---|---|---|---|
| `streamed-text.tsx` (new) | answer streams in a line at a time, with a growing-edge caret | line-level blur-in, memoised lines | caret in AI border, `tabular-nums`, `aria-busy` |
| `agent-thinking.tsx` (new) | `AgentThinking` and `DotGrid`: dot grid, shimmering label, timer | agent-thinking wave/spin | text tokens only (no blue); dropped the stars/infinity variants |
| `composer-rim.tsx` (new) | busy segment travelling the composer's border | composer-loader | one short gold segment, no 4-colour band or inward bloom (those read as glow under the unslop rules) |
| `agent-log.tsx` (new) | `AgentLog` steps plus `useRevealTicker` | agent-log reveal and tree guide | statuses pending/running/done/failed, quiet meta detail, check per finished step |
| `prompt-input.tsx` | shows `ComposerRim` while `isGenerating` | — | Send/Stop already shared a slot |
| `thinking.tsx` | processing state is now `AgentThinking` with a timer | — | — |
| `reasoning-status.tsx` | dot grid and shimmering label replace loading dots | — | same API |
| `streaming-response.tsx` | string children stream through `StreamedText` | — | node children render as before |
| `ai-chat-demo.tsx` (new) | the whole layer working, scripted, no model needed | agent-chat flow | CRM scripts; stop works at every stage and leaves an honest interrupted answer |
| `styles/globals.css` | `.ai-shimmer-text` and the rim keyframes | shimmer CSS | animation only under `prefers-reduced-motion: no-preference` |

**Gallery** (`/#ai`): "AI chat (interactive)" (click a prompt, or type and press Enter; Stop works), "Agent thinking", "Agent log" (with Replay) and "Streamed text".

## Not taken (and why)

- **Iridescent 4-colour rim, bloom, sparkle and comet thinking variants:** they conflict with the unslop direction (one accent, no glow).
- **Read aloud in the demo:** our `MessageActions` already has read-aloud states. The demo shows Copy and Regenerate only, so it carries no fake control.
- **Live model wiring (`/api/chat`, AI SDK):** this is a component library with no keys. To connect it, replace the scripted timers in `send()` in `ai-chat-demo.tsx` for `useChat` and map message parts to `AgentLog` steps and `StreamedText`.

## Colour: BoardUI's AI layer vs the brand

### How BoardUI colours AI

- **AI has no colour of its own.** The chat, the composer, messages, thinking and the agent log use only neutral tokens (`text-primary/secondary/tertiary`, `background-primary/secondary`, `foreground-icon-*`). Its only AI-named tokens (`ai-chat-composer-add-*`) are neutral-100/200.
- **The brand hue appears in two places:** the Send button (`bg-button-primary`, accent-500 → 600) and the focus ring. Everything else stays grey. The sparkle glyph is neutral too.
- **The brand is re-tintable.** Every interactive surface reads from 11 `accent-*` variables (default blue). Because the AI layer uses only neutrals plus accent, it follows a re-tint automatically.
- **"AI-ness" comes from motion, not colour:** a shimmering label, a travelling rim light and a growing-edge caret. Colour shows up only *while busy*, as light.
- **Two places break their own rule:**
  - `ComposerLoader` hard-codes four hex colours (`#5eead4` teal, `#46baec` cyan, `#e633a4` magenta, `#00faa7` mint), so the rim stays iridescent whatever the brand is.
  - `AgentThinking`'s `accent` tone is raw `--color-blue-500`, not `accent-500`, so it stays blue after a re-tint.

### How ours colours AI

- **Figma** had its own AI family: a violet → magenta → teal gradient, the same iridescent style as BoardUI's rim.
- **The unslop pass** pointed every `ai-*` token at the gold brand ramp. The AI tokens are now exact aliases of interaction tokens:

| AI token | Value | Same value as | Effect |
|---|---|---|---|
| `ai-border` | brand-700 | `border-focus`, `focus-default` | an AI chip's border looks like a focus ring |
| `ai-surface(-start/-mid)` | brand-50 | `surface-primary-selected`, `surface-raised-selected` | an AI card looks like a selected row |
| `bg-ai-gradient` (`ai-accent-*`) | brand-400 | `action-primary` | Generate looks the same as every primary button |
| `ai-accent-start/mid/end` | all brand-400 | each other | three tokens for one value; the "gradient" is flat |

- **What works:** the rim and caret read `ai-border`, so they re-tint with the brand. That is better than BoardUI's hard-coded rim. Contrast passes: `ai-text` on `ai-surface` is 6.1:1 in light and 5.8:1 in dark, and `ai-border` on the surface is 4.0:1 (non-text needs 3:1). `icon-on-ai` is dark because white on brand-400 is only 1.9:1.

### Recommendation (applied)

Follow BoardUI's model and keep the brand for interaction.
- **AI at rest is neutral:**
  - `ai-surface` → `surface-secondary`
  - `ai-border` → `border-subtle`
  - `ai-text` → `text-primary`
  - `ai-icon` → `icon-secondary`
- **Gold marks only the AI action and the busy state:** Generate, the rim and the caret.
- **The sparkle and motion say "AI".**
- **Collapse `ai-accent-start/mid/end` into one `ai-accent`.**

This keeps one accent (unslop), ends the focus and selected collisions, and keeps the re-tint path.

**Applied:** `ai-*` now point at neutral tokens. `ai-accent` (gold) colours Generate, the composer rim, the stream caret and the live dots. AI focus rings use `focus-ring`. The `bg-ai-gradient` and `bg-ai-surface-gradient` utilities are gone. `/compare` → AI shows three columns: Figma, unslop gold and neutral.

**Alternative:** if AI content should stay tinted, use the muted `gold-*` taupe ramp (gold-50 surface, gold-300 border) instead of `brand-*`. Brand then means "you can act or this is selected", and gold means "AI wrote this". It needs no new hue.
