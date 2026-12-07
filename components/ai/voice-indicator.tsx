import { LoadingDots } from "@/components/base/loading-dots/loading-dots";
import { cx } from "@/utils/cx";

/**
 * Voice Indicator (Prompt Input part, Figma 1275:146).
 *   Listening    — live waveform (AI gradient: the voice-processing moment) + elapsed time.
 *   Transcribing — AI chip with dots + "Transcribing".
 * Bars hold still under reduced motion.
 */
export interface VoiceIndicatorProps {
  status: "listening" | "transcribing";
  /** Elapsed time while listening, e.g. "0:12". */
  elapsed?: string;
  className?: string;
}

const BARS = [40, 70, 100, 55, 85, 35, 65, 95, 50, 75, 30, 60];

export function VoiceIndicator({ status, elapsed, className }: VoiceIndicatorProps) {
  if (status === "transcribing") {
    return (
      <span
        role="status"
        className={cx("inline-flex h-6 items-center gap-1 rounded-full border border-ai-border bg-ai-surface-mid px-2.5 text-label-2-medium text-ai-text", className)}
      >
        <LoadingDots label={null} className="w-5 gap-1 text-ai-icon" />
        Transcribing
      </span>
    );
  }
  return (
    <span role="status" aria-label={`Listening${elapsed ? `, ${elapsed}` : ""}`} className={cx("inline-flex h-8 items-center gap-3", className)}>
      <span aria-hidden className="flex h-6 items-center gap-0.5">
        {BARS.map((h, i) => (
          <span
            key={i}
            className="w-0.5 rounded-full bg-ai-gradient animate-pulse motion-reduce:animate-none"
            style={{ height: `${h}%`, animationDelay: `${(i % 4) * 120}ms` }}
          />
        ))}
      </span>
      {elapsed && <span aria-hidden className="text-caption-1-medium text-text-secondary tabular-nums">{elapsed}</span>}
    </span>
  );
}
