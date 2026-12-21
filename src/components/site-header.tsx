"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Heart, Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";

const links = [
  { href: "/placements", label: "Volunteer" },
  { href: "/accommodation", label: "Stay" },
  { href: "/tours", label: "Tours" },
  { href: "/requirements", label: "Requirements" },
  { href: "/#how-it-works", label: "How it works" },
  { href: "/about", label: "About" },
];

export function SiteHeader({ donateHref }: { donateHref: string }) {
  const pathname = usePathname();
  const hasDonate = Boolean(process.env.NEXT_PUBLIC_DONATE_URL?.trim());
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) =>
    !href.includes("#") &&
    (pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawerRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]):not([tabindex="-1"])',
      );
      if (!focusable || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="no-print sticky top-0 z-50 border-b border-line bg-background">
      <div className="container-page flex h-[72px] items-center justify-between gap-2">
        <Link
          href="/"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          onClick={close}
        >
          <Logo className="h-8 w-auto sm:h-10" priority />
        </Link>

        <nav
          className="hidden items-center gap-0.5 xl:flex"
          aria-label="Main"
        >
          {links.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-lg px-2.5 py-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? "text-primary-dark underline decoration-2 underline-offset-[10px]"
                    : "text-ink hover:text-primary-dark"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {hasDonate ? (
            <a
              href={donateHref}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 py-2 text-[15px] font-semibold text-ink transition-colors duration-150 hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Heart className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              Donate
            </a>
          ) : null}
          <Link
            href="/login"
            aria-current={isActive("/login") ? "page" : undefined}
            className={`rounded-lg px-2.5 py-2 text-[15px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isActive("/login")
                ? "text-primary-dark underline decoration-2 underline-offset-[10px]"
                : "text-ink hover:text-primary-dark"
            }`}
          >
            Log in
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/placements" className="btn-primary hidden px-4 xl:inline-flex">
            Find a placement
          </Link>
          {hasDonate ? (
            <a
              href={donateHref}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary sm:px-2.5 sm:text-[15px] xl:hidden"
            >
              <Heart
                className="hidden h-4 w-4 sm:block"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              Donate
            </a>
          ) : null}
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[70] xl:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close menu"
            className="absolute inset-0 h-full w-full cursor-default bg-ink/40"
            onClick={close}
          />
          <div
            ref={drawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute right-0 top-0 flex h-full w-[min(22rem,88vw)] flex-col border-l border-line bg-background"
          >
            <div className="flex h-[72px] shrink-0 items-center justify-between gap-3 border-b border-line px-4">
              <Link
                href="/"
                onClick={close}
                className="flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <Logo className="h-9 w-auto" priority />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-ink transition-colors duration-150 hover:bg-primary-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto px-4 py-3"
              aria-label="Mobile"
            >
              <ul className="flex flex-col">
                {links.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={close}
                        aria-current={active ? "page" : undefined}
                        className={`flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                          active
                            ? "bg-primary-light text-primary-dark"
                            : "text-ink hover:text-primary-dark"
                        }`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
                {hasDonate ? (
                  <li>
                    <a
                      href={donateHref}
                      onClick={close}
                      className="flex min-h-11 items-center gap-2 rounded-lg px-3 py-2.5 text-base font-semibold text-ink hover:text-primary-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <Heart
                        className="h-4 w-4"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                      Donate
                    </a>
                  </li>
                ) : null}
                <li>
                  <Link
                    href="/login"
                    onClick={close}
                    aria-current={isActive("/login") ? "page" : undefined}
                    className={`flex min-h-11 items-center rounded-lg px-3 py-2.5 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      isActive("/login")
                        ? "bg-primary-light text-primary-dark"
                        : "text-ink hover:text-primary-dark"
                    }`}
                  >
                    Log in
                  </Link>
                </li>
              </ul>
            </nav>

            <div className="shrink-0 space-y-2 border-t border-line bg-background p-4">
              <Link
                href="/apply"
                onClick={close}
                className="btn-secondary w-full"
              >
                Apply
              </Link>
              {hasDonate ? (
                <a
                  href={donateHref}
                  onClick={close}
                  className="btn-secondary w-full"
                >
                  Donate
                </a>
              ) : null}
              <Link
                href="/placements"
                onClick={close}
                className="btn-primary w-full"
              >
                Find a placement
                <ArrowRight
                  className="h-4 w-4"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
