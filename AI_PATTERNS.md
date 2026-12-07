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
