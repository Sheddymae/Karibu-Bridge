"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { FocusEvent, KeyboardEvent, ReactNode } from "react";

export type RevealCardProps = {
  /** Unique id on the page. Also used for the "one panel open" rule. */
  cardId: string;
  title: string;
  summary: string;
  href: string;
  linkLabel: string;
  /** Up to three short bullets. Keep the whole panel near 40 words. */
  revealItems?: string[];
  /** One short sentence, used when a bullet list would be too long. */
  revealText?: string;
  /** Icon element. Shown at 24px with a teal 1.5 stroke. */
  icon?: ReactNode;
  /** Optional row above the title, for example an agency name or chip. */
  eyebrow?: ReactNode;
  /** Optional small meta line, for example a "Last checked" date. */
  meta?: ReactNode;
  headingLevel?: 2 | 3;
  linkVariant?: "text" | "outline";
  /** External link. Adds target, rel and a new-tab hint. */
  external?: boolean;
  /** Teal outline card, used by the "Not sure?" pathway card. */
  variant?: "default" | "outline";
  /**
   * Optional 120px tinted header shown above the body. Used by the stay and
   * tour cards. When set, the small inline icon is not rendered.
   */
  header?: ReactNode;
  /** Opens the reveal panel on first render. Used by the demo page only. */
  defaultOpen?: boolean;
  className?: string;
};

const HOVER_INTENT_MS = 80;

/**
 * Card with a reveal panel.
 *
 * Resting state: icon, title, one-sentence summary and an action.
 * Hover or keyboard focus: the card lifts 2px and a mist teal panel slides up
 * from the bottom. The panel is an overlay, so the card never changes height.
 * On touch screens a "More info" button toggles the panel. Escape closes it.
 *
 * The panel stays in the DOM at all times and is linked with aria-describedby,
 * so the facts are never hover-only for assistive technology.
 */
export function RevealCard({
  cardId,
  title,
  summary,
  href,
  linkLabel,
  revealItems,
  revealText,
  icon,
  eyebrow,
  meta,
  headingLevel = 3,
  linkVariant = "text",
  external = false,
  variant = "default",
  header,
  defaultOpen = false,
  className = "",
}: RevealCardProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [open, setOpen] = useState(defaultOpen);
  const [dismissed, setDismissed] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shown = !dismissed && (hovered || focused || open);
  const panelId = `reveal-panel-${cardId}`;
  const titleId = `reveal-title-${cardId}`;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  const linkName = `${title}: ${linkLabel}${external ? " (opens in new tab)" : ""}`;
  const items = revealItems?.slice(0, 3);

  // Only one reveal panel is open at a time on touch screens.
  useEffect(() => {
    const onOtherOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ id?: string }>).detail;
      if (detail?.id && detail.id !== cardId) setOpen(false);
    };
    window.addEventListener("karibu:reveal-open", onOtherOpen);
    return () => window.removeEventListener("karibu:reveal-open", onOtherOpen);
  }, [cardId]);

  useEffect(() => {
    return () => {
      if (hoverTimer.current) clearTimeout(hoverTimer.current);
    };
  }, []);

  const clearHoverTimer = () => {
    if (hoverTimer.current) {
      clearTimeout(hoverTimer.current);
      hoverTimer.current = null;
    }
  };

  const onMouseEnter = () => {
    if (
      typeof window === "undefined" ||
      !window.matchMedia("(hover: hover)").matches
    ) {
      return;
    }
    clearHoverTimer();
    hoverTimer.current = setTimeout(() => {
      setDismissed(false);
      setHovered(true);
    }, HOVER_INTENT_MS);
  };

  const onMouseLeave = () => {
    clearHoverTimer();
    setHovered(false);
    setDismissed(false);
  };

  const onFocus = (event: FocusEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (
      typeof target.matches === "function" &&
      target.matches(":focus-visible")
    ) {
      setDismissed(false);
      setFocused(true);
    }
  };

  const onBlur = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setFocused(false);
      setDismissed(false);
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "Escape" && shown) {
      clearHoverTimer();
      setHovered(false);
      setFocused(false);
      setOpen(false);
      setDismissed(true);
    }
  };

  const toggleOpen = () => {
    const next = !open;
    setOpen(next);
    setDismissed(false);
    if (next) {
      window.dispatchEvent(
        new CustomEvent("karibu:reveal-open", { detail: { id: cardId } }),
      );
    }
  };

  const cardClass = [
    "reveal-card group relative flex h-full min-w-0 flex-col overflow-hidden rounded-card border bg-surface",
    "transition-[translate,border-color,box-shadow] duration-200 ease-out",
    variant === "outline" || shown ? "border-primary" : "border-line",
    shown
      ? "shadow-[0_6px_20px_rgba(6,129,126,0.10)] motion-safe:-translate-y-0.5"
      : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article
      id={cardId}
      className={cardClass}
      data-reveal-state={shown ? "open" : "closed"}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onFocus={onFocus}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
    >
      {header ? (
        <div className="flex h-[120px] items-center justify-center bg-primary-light text-primary">
          {header}
        </div>
      ) : null}
      <div className="flex flex-1 flex-col gap-4 p-6">
        {!header && icon ? (
          <div className="flex h-6 w-6 items-center justify-center text-primary [&>svg]:h-6 [&>svg]:w-6">
            {icon}
          </div>
        ) : null}

        {eyebrow ? <div className="min-w-0">{eyebrow}</div> : null}

        <div className="min-w-0">
          <Heading
            id={titleId}
            className="h3 [overflow-wrap:anywhere] text-ink"
          >
            {title}
          </Heading>
          {meta ? (
            <div className="mt-1 text-sm leading-relaxed text-ink-muted">
              {meta}
            </div>
          ) : null}
        </div>

        <p className="text-base leading-relaxed text-ink [overflow-wrap:anywhere]">
          {summary}
        </p>

        {/*
          The action row sits above the panel so the link label stays visible
          and the touch button stays clickable. Clicks pass through the rest of
          the row to the stretched link below.
        */}
        <div className="pointer-events-none relative z-20 mt-auto flex flex-wrap items-center justify-between gap-3 pt-2">
          {linkVariant === "outline" ? (
            <span className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary bg-surface px-4 py-2 text-[15px] font-semibold text-primary-dark">
              {linkLabel}
              {external ? (
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </span>
          ) : (
            <span className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-semibold text-primary-dark">
              {linkLabel}
              {external ? (
                <ArrowUpRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </span>
          )}

          <button
            type="button"
            onClick={toggleOpen}
            aria-expanded={open}
            aria-controls={panelId}
            className="pointer-events-auto inline-flex min-h-11 items-center justify-center rounded-xl border border-primary bg-surface px-3.5 py-2 text-sm font-semibold text-primary-dark transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary [@media(hover:hover)]:hidden"
          >
            {open ? "Hide info" : "More info"}
          </button>
        </div>
      </div>

      {/* Stretched link: one Tab stop per card. */}
      {external ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={linkName}
          aria-describedby={panelId}
          className="absolute inset-0 z-[15] rounded-card"
        >
          <span className="sr-only">{linkLabel}</span>
        </a>
      ) : (
        <Link
          href={href}
          aria-label={linkName}
          aria-describedby={panelId}
          className="absolute inset-0 z-[15] rounded-card"
        >
          <span className="sr-only">{linkLabel}</span>
        </Link>
      )}

      {/*
        Reveal panel. Always in the DOM and always exposed to assistive
        technology. It is hidden with opacity and transform only, never
        display: none.
      */}
      <div
        id={panelId}
        role="group"
        aria-label={`${title}: more information`}
        className={`reveal-panel absolute inset-x-0 bottom-0 z-10 border-t border-primary bg-primary-light px-6 pb-20 pt-4 text-ink transition-[translate,opacity] duration-200 ease-out ${
          shown
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
      >
        {items && items.length > 0 ? (
          <ul className="space-y-2 text-[15px] leading-snug">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">{item}</span>
              </li>
            ))}
          </ul>
        ) : revealText ? (
          <p className="text-[15px] leading-snug [overflow-wrap:anywhere]">
            {revealText}
          </p>
        ) : null}
      </div>
    </article>
  );
}
