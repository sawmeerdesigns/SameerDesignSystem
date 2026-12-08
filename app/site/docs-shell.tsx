"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiArrowRightSLine, RiCloseLine, RiMenuLine } from "@remixicon/react";
import { BrandLink } from "@/app/gallery/brand-link";
import { IconButton } from "@/components/base/buttons/icon-button";
import { cx } from "@/utils/cx";
import { GithubLink } from "./github-link";
import { SECTIONS, SITE_LINKS } from "./nav";
import { SiteSearch } from "./search";
import { ThemeToggle } from "./theme-toggle";

export type Crumb = { label: string; href?: string };
export type TocEntry = { id: string; label: string };

/** Opens the phone menu from the page's header; the menu itself lives in the persistent frame. */
const MenuContext = createContext<() => void>(() => {});

function Sidebar({
  onNavigate,
  site,
}: {
  onNavigate?: () => void;
  site?: boolean;
}) {
  const pathname = usePathname();
  const nav = useRef<HTMLElement>(null);
  // On first load, bring the current page's entry into view; after that the list keeps its own scroll.
  useEffect(() => {
    nav.current
      ?.querySelector('[aria-current="page"]')
      ?.scrollIntoView({ block: "center" });
  }, []);
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex h-10 items-center px-2">
        <BrandLink />
      </div>
      <SiteSearch className="w-full" />
      <nav
        ref={nav}
        aria-label="Docs"
        className="-mx-1 flex-1 overflow-y-auto px-1 pb-4"
      >
        <ul className="flex flex-col gap-5">
          {site && (
            <li>
              <ul className="flex flex-col gap-0.5">
                {[{ label: "Home", href: "/" }, ...SITE_LINKS].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      aria-current={pathname === l.href ? "page" : undefined}
                      className="flex h-9 items-center rounded-default px-2 text-label-1-medium text-text-secondary outline-none hover:bg-surface-primary-hover hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-[current=page]:text-text-primary"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          )}
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <Link
                href={
                  s.id === "getting-started"
                    ? "/docs/introduction"
                    : `/components#${s.id}`
                }
                onClick={onNavigate}
                className="flex h-7 items-center rounded-small px-2 text-caption-1-medium tracking-wide text-text-tertiary uppercase outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
              >
                {s.title}
              </Link>
              <ul className="mt-1 flex flex-col gap-0.5 border-s border-border-subtle ms-2">
                {s.items.map((i) => (
                  <li key={i.id}>
                    <Link
                      href={i.href}
                      onClick={onNavigate}
                      aria-current={pathname === i.href ? "page" : undefined}
                      className="-ms-px block truncate border-s border-transparent py-1.5 ps-3 pe-2 text-body-3-regular text-text-secondary outline-none transition-colors hover:border-border-strong hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring aria-[current=page]:border-text-primary aria-[current=page]:text-label-2-medium aria-[current=page]:text-text-primary"
                    >
                      {i.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

/** Highlights the TOC entry whose section is nearest the top of the viewport. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    if (!ids.length) return;
    const onScroll = () => {
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ids.join(",")]); // eslint-disable-line react-hooks/exhaustive-deps
  return active;
}

/**
 * The persistent part of the docs layout, rendered once by app/(docs)/layout.tsx: skip link, the floating sidebar
 * (brand, ⌘K search, guides and every component) and the phone menu. Moving between pages swaps only the content
 * beside it, so the sidebar keeps its scroll position and never reloads.
 */
export function DocsFrame({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState(false);
  return (
    <MenuContext.Provider value={() => setMenu(true)}>
      <div className="flex min-h-screen">
        <a
          href="#content"
          className="sr-only z-50 rounded-default bg-surface-raised px-3 py-2 text-label-1-medium text-text-primary shadow-white-2 focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:ring-2 focus:ring-focus-ring"
        >
          Skip to content
        </a>
        <aside className="sticky top-0 hidden h-screen w-72 shrink-0 p-3 lg:block">
          <div className="h-full rounded-large border border-border-subtle bg-surface-raised p-3 shadow-white-1">
            <Sidebar />
          </div>
        </aside>

        {menu && <PhoneMenu onClose={() => setMenu(false)} />}

        {children}
      </div>
    </MenuContext.Provider>
  );
}

/**
 * Phone and tablet menu: site links, search, every docs and component page, GitHub and theme.
 * Used by the docs bar and the landing header below the lg breakpoint.
 */
export function PhoneMenu({ onClose }: { onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div
      className="fixed inset-0 z-50 bg-surface-scrim lg:hidden"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal
        aria-label="Menu"
        className="flex h-full w-80 max-w-[85vw] flex-col bg-surface-raised p-3 shadow-white-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-end gap-2">
          <GithubLink />
          <ThemeToggle />
          <IconButton
            icon={RiCloseLine}
            label="Close menu"
            onPress={onClose}
            autoFocus
          />
        </div>
        <div className="min-h-0 flex-1">
          <Sidebar site onNavigate={onClose} />
        </div>
      </div>
    </div>
  );
}

/** One docs page beside the persistent sidebar: a breadcrumb bar with GitHub and theme, the page, and "On this page" on wide screens. */
export function DocsShell({
  crumbs,
  toc = [],
  children,
}: {
  activeId?: string;
  crumbs: Crumb[];
  toc?: TocEntry[];
  children: ReactNode;
}) {
  const openMenu = useContext(MenuContext);
  const active = useActiveSection(toc.map((t) => t.id));

  return (
    <div className="flex min-w-0 flex-1">
      <main id="content" tabIndex={-1} className="min-w-0 flex-1 outline-none">
        <div className="sticky top-0 z-30 border-b border-border-subtle bg-surface-primary/85 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-200 items-center gap-3 px-6">
            <span className="lg:hidden">
              <IconButton
                icon={RiMenuLine}
                label="Open menu"
                onPress={openMenu}
              />
            </span>
            <nav aria-label="Breadcrumb" className="min-w-0 flex-1">
              <ol className="flex items-center gap-1 text-label-2-medium">
                {crumbs.map((c, i) => (
                  <li key={c.label} className="flex min-w-0 items-center gap-1">
                    {i > 0 && (
                      <RiArrowRightSLine
                        aria-hidden
                        className="size-4 shrink-0 text-icon-tertiary rtl:rotate-180"
                      />
                    )}
                    {c.href ? (
                      <a
                        href={c.href}
                        className="truncate rounded-small text-text-tertiary outline-none hover:text-text-primary focus-visible:ring-2 focus-visible:ring-focus-ring"
                      >
                        {c.label}
                      </a>
                    ) : (
                      <span
                        aria-current="page"
                        className="truncate text-text-primary"
                      >
                        {c.label}
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
            <GithubLink />
            <ThemeToggle />
          </div>
        </div>
        <div className="mx-auto max-w-200 px-6 pt-8 pb-16">{children}</div>
      </main>

      {toc.length > 0 && (
        <aside className="sticky top-0 hidden h-screen w-56 shrink-0 pt-20 pe-6 xl:block">
          <p className="mb-3 text-label-2-medium text-text-primary">
            On this page
          </p>
          <ul className="flex flex-col border-s border-border-subtle">
            {toc.map((t) => (
              <li key={t.id}>
                <a
                  href={`#${t.id}`}
                  aria-current={active === t.id ? "location" : undefined}
                  className={cx(
                    "-ms-px block border-s py-1.5 ps-3 text-body-3-regular outline-none transition-colors focus-visible:ring-2 focus-visible:ring-focus-ring",
                    active === t.id
                      ? "border-text-primary text-text-primary"
                      : "border-transparent text-text-tertiary hover:text-text-primary",
                  )}
                >
                  {t.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  );
}
