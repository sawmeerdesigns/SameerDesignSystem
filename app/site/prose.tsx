import type { ReactNode } from "react";

/** Plain docs typography for guide pages. */
export const P = ({ children }: { children: ReactNode }) => <p className="text-body-1-regular text-text-secondary">{children}</p>;
export const H2 = ({ id, children }: { id: string; children: ReactNode }) => (
  <h2 id={id} className="scroll-mt-24 pt-4 text-heading-2-semibold text-text-primary">
    {children}
  </h2>
);
export const C = ({ children }: { children: ReactNode }) => (
  <code className="rounded-small bg-surface-secondary px-1 py-0.5 text-code-2-regular text-text-primary">{children}</code>
);
export const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="rounded-small text-text-link underline underline-offset-2 outline-none hover:no-underline focus-visible:ring-2 focus-visible:ring-focus-ring">
    {children}
  </a>
);
