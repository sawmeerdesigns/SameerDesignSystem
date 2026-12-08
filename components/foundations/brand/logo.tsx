import { cx } from "@/utils/cx";

export interface LogoProps {
  /** Initials = the "SA" monogram alone, for tight / icon-only spaces. Wordmark = monogram + product name. */
  type?: "initials" | "wordmark";
  className?: string;
}

/**
 * Sameer brand mark (Figma: Logo file, "Sameer Logo" 38:268): the SA monogram.
 * One colour, drawn in currentColor = Text/Primary, so it is ink on light and near-white on dark,
 * matching the light and dark favicons in Figma. 537 × 255, rendered 20px tall (42px wide).
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 537 255" fill="currentColor" aria-hidden className={cx("h-5 w-auto shrink-0 text-text-primary", className)}>
      <path d="M103.327 2.13803C107.539 1.49062 119.803 1.71341 124.502 1.72241L163.967 1.7997L299.894 1.83645C289.184 18.1657 277.642 33.987 266.842 50.3035L154.68 50.3726C137.271 50.3688 118.701 49.6929 101.346 51.3613C98.2844 51.6554 93.4567 54.8076 90.8902 56.6118C78.9779 64.9876 75.9194 82.4391 85.2652 93.9072C93.7897 104.555 104.476 105.872 117.247 105.489C122.675 105.326 128.595 105.42 134.08 105.408L193.651 105.338C222.913 105.319 242.859 103.866 269.489 118.325C293.722 131.486 304.814 145.162 320.902 166.628C341.699 195.555 362.714 224.323 383.954 252.929C364.207 253.311 343.079 252.99 323.242 252.999C311.812 238.023 301.214 221.913 290.024 206.721C279.472 192.402 271.574 179.381 257.557 168.088C237.802 152.178 220.294 153.484 196.9 153.512L138.251 153.614C124.318 153.641 105.405 154.456 92.2874 151.677C80.0962 149.113 68.6444 143.818 58.7939 136.189C42.9659 123.737 32.7577 105.486 30.4304 85.4789C25.3807 41.3494 61.1249 6.80567 103.327 2.13803Z" />
      <path d="M358.177 0C362.587 3.2633 409.162 73.7265 415.739 83.4796L488.294 189.944C504.764 213.662 518.984 232.065 536.827 254.479C515.647 254.946 492.719 254.556 471.367 254.599C464.909 244.623 458.084 234.604 451.529 224.646L358.582 85.1526C347.827 100.758 337.109 116.858 326.572 132.623C315.367 118.49 305.264 110.252 290.257 100.373L358.177 0Z" />
      <path d="M235.034 184.599C250.804 193.087 258.638 206.075 268.859 220.255L267.119 222.002C228.154 260.902 187.052 253.023 136.352 253.029L36.1642 253.008L0 252.967C12.2738 236.699 25.5923 220.921 38.2613 204.911C90.7313 206.104 144.434 204.527 196.974 204.685C212.701 204.731 225.142 196.177 235.034 184.599Z" />
    </svg>
  );
}

export function Logo({ type = "initials", className }: LogoProps) {
  if (type === "initials") {
    return (
      <span role="img" aria-label="Sameer" className={cx("inline-flex", className)}>
        <LogoMark />
      </span>
    );
  }

  return (
    <span className={cx("inline-flex items-center gap-2", className)}>
      <LogoMark />
      <span className="text-heading-4-semibold whitespace-nowrap text-text-primary">Sameer CRM</span>
    </span>
  );
}
