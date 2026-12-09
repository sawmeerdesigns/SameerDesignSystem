"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { ANATOMY } from "@/app/anatomy";
import { SITE } from "@/app/site/nav";
import { cx } from "@/utils/cx";
import { container, linkButton, SectionIntro, sectionSpace } from "./shared";

const COMMAND = `npx shadcn@latest add ${SITE}/r/button.json`;

/** Types the install command once, when it scrolls into view. Reduced motion shows it whole. */
function TypedCommand() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(COMMAND.length);
      return;
    }
    let timer = 0;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      timer = window.setInterval(() => {
        setCount((n) => {
          if (n >= COMMAND.length) window.clearInterval(timer);
          return Math.min(n + 1, COMMAND.length);
        });
      }, 28);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer);
    };
  }, []);

  const done = count >= COMMAND.length;
  // One line: on narrow screens the font shrinks so the ~47em-wide command fits the page (100vw minus the 3rem padding).
  return (
    <p
      ref={ref}
      className="relative mb-2 whitespace-nowrap text-code-2-regular md:text-code-1-regular"
      style={{ fontSize: "min(0.875rem, calc((100vw - 3rem) / 48))" }}
    >
      <span className="sr-only">{COMMAND}</span>
      {/* Full command reserves the space, so typing never reflows the heading */}
      <span aria-hidden className="invisible">
        {COMMAND}
        <span className="ms-0.5 inline-block w-2" />
      </span>
      <span aria-hidden className="absolute inset-0 text-start">
        <span className="text-text-tertiary">{COMMAND.slice(0, Math.min(count, 4))}</span>
        <span className="text-text-secondary">{COMMAND.slice(4, Math.min(count, 22))}</span>
        <span className="text-text-brand">{COMMAND.slice(22, count)}</span>
        <span
          className={`ms-0.5 inline-block h-[1.1em] w-2 translate-y-[0.2em] bg-action-primary ${done ? "motion-safe:animate-pulse" : ""}`}
        />
      </span>
    </p>
  );
}

/* ---------- Tiles ---------- */

/** Sixteen components with a short name and one line each. Previews come from the anatomy examples. */
const TILES = [
  { id: "cards-metric-card", title: "Metric card", text: "A number, its trend and what it is compared to" },
  { id: "new-pipeline-board", title: "Pipeline board", text: "Drag deals between stages, or move them by keyboard" },
  { id: "ai-action-card", title: "AI action card", text: "A change the assistant proposes, for you to approve" },
  { id: "navigation-command-menu", title: "Command menu", text: "Search records and run actions from the keyboard" },
  { id: "ai-prompt-input", title: "Prompt input", text: "The composer: context chips, attachments, voice, stop" },
  { id: "new-segmented-control", title: "Segmented control", text: "Switch between two to five views of the same data" },
  { id: "ai-agent-log", title: "Agent log", text: "The assistant's steps, drawn in one at a time" },
  { id: "new-notification-center", title: "Notification center", text: "Mentions, assignments and alerts, read and unread" },
  { id: "cards-status-card", title: "Status card", text: "When the status is the subject, with icon and label" },
  { id: "ai-follow-up-suggestions", title: "Follow-up suggestions", text: "Next questions under the latest answer" },
  { id: "overlays-feedback-toast", title: "Toast", text: "A short confirmation, with undo, that leaves on its own" },
  { id: "forms-sentiment-scale", title: "Sentiment scale", text: "Five faces for how a call or demo went" },
  { id: "navigation-sidebar", title: "Sidebar", text: "Workspace, sections, counts and a collapse toggle" },
  { id: "new-scheduler", title: "Scheduler", text: "Day and week views with overlapping meetings" },
  { id: "ai-agent-thinking", title: "Agent thinking", text: "A dot grid, a shimmering label and a timer while it works" },
  { id: "forms-file-upload-dropzone", title: "File upload", text: "Drop a contract or CSV, with progress and errors" },
];

const PAD = 20;

/**
 * Centres the example and scales it down (never up, never below 62%) to fit the preview box.
 * Anything still too big is cropped from the top-start corner, so it reads as a window onto the component.
 */
function Fit({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ scale: number; cropX: boolean; cropY: boolean } | null>(null);

  useLayoutEffect(() => {
    const b = box.current;
    const i = inner.current;
    if (!b || !i) return;
    const measure = () => {
      const w = b.clientWidth - 2 * PAD;
      const h = b.clientHeight - 2 * PAD;
      const scale = Math.max(0.62, Math.min(1, w / i.offsetWidth, h / i.offsetHeight));
      setFit({ scale, cropX: i.offsetWidth * scale > w, cropY: i.offsetHeight * scale > h });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(b);
    ro.observe(i);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={box}
      className={cx("relative flex h-full overflow-hidden p-5", fit?.cropX ? "justify-start" : "justify-center", fit?.cropY ? "items-start" : "items-center")}
    >
      <div
        ref={inner}
        className="w-max shrink-0"
        style={{
          transform: `scale(${fit?.scale ?? 1})`,
          transformOrigin: `${fit?.cropX ? "left" : "center"} ${fit?.cropY ? "top" : "center"}`,
          opacity: fit ? 1 : 0,
        }}
      >
        {children}
      </div>
    </div>
  );
}

/** BoardUI-style tile: an outer card holding an inset preview panel, then the title and two lines below. */
function Tile({ href, title, text, children }: { href: string; title: string; text: string; children: ReactNode }) {
  return (
    <li className="group relative flex flex-col rounded-3xl border border-border-subtle bg-surface-raised p-2 transition-colors duration-120 ease-standard hover:border-border-default has-focus-visible:ring-2 has-focus-visible:ring-focus-ring has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-surface-primary motion-reduce:transition-none">
      {children}
      <div className="flex flex-col gap-1 px-3 pt-4 pb-3">
        <h3 className="text-heading-4-medium text-text-primary">
          {/* Stretched link: the whole tile is the target, without nesting the preview's own links */}
          <a href={href} className="outline-none after:absolute after:inset-0 after:rounded-3xl">
            {title}
          </a>
        </h3>
        <p className="line-clamp-2 text-body-2-regular text-text-secondary">{text}</p>
      </div>
    </li>
  );
}

/** Grey inset panel the preview sits in; decorative, so inert. */
function Inset({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div inert aria-hidden className={cx("pointer-events-none overflow-hidden rounded-2xl bg-surface-secondary dark:bg-surface-primary", className)}>
      {children}
    </div>
  );
}

export function InstallSection() {
  return (
    <section aria-labelledby="install-title" className={sectionSpace}>
      <div className={container}>
        <SectionIntro
          id="install-title"
          above={<TypedCommand />}
          title="Install one component at a time"
          actions={
            <>
              <a href="/docs/installation" className={linkButton.primary}>
                Read the install guide
              </a>
              <a href="/components" className={linkButton.secondary}>
                Browse components
              </a>
            </>
          }
        >
          Each component is copied into your project as source, with the components it depends on. Anatomy, usage and the four interaction states
          are documented for every one.
        </SectionIntro>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TILES.map((t) => (
            <Tile key={t.id} href={`/components/${t.id}`} title={t.title} text={t.text}>
              <Inset className="h-50">
                <Fit>{ANATOMY[t.id]?.example}</Fit>
              </Inset>
            </Tile>
          ))}
        </ul>
      </div>
    </section>
  );
}
