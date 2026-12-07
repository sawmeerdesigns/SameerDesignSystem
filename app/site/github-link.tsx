import { RiGithubFill } from "@remixicon/react";
import { REPO } from "./nav";

export function GithubLink() {
  return (
    <a
      href={REPO}
      target="_blank"
      rel="noreferrer"
      aria-label="Source on GitHub"
      className="flex size-9 items-center justify-center rounded-default border border-border-default text-icon-primary outline-none transition-colors hover:bg-surface-primary-hover focus-visible:ring-2 focus-visible:ring-focus-ring"
    >
      <RiGithubFill aria-hidden className="size-5" />
    </a>
  );
}
