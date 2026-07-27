"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { mainNav, orderCta, siteCity, siteName } from "@/data/site";

const FOCUSABLE = "a[href], button:not([disabled])";

function subscribeClient() {
  return () => {};
}

function getClientSnapshot() {
  return true;
}

function getServerSnapshot() {
  return false;
}

/**
 * Phase 3 — full-screen mobile navigation panel (portal).
 * Scrollable link list + sticky Order CTA so short / landscape screens
 * never cut off the primary action.
 */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const isClient = useSyncExternalStore(
    subscribeClient,
    getClientSnapshot,
    getServerSnapshot,
  );
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const panelId = useId();

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;

    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const getFocusable = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [],
      );

    window.requestAnimationFrame(() => {
      getFocusable()[0]?.focus();
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const items = getFocusable();
      if (items.length === 0) return;

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (
        event.shiftKey &&
        (active === first || !panelRef.current?.contains(active))
      ) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
    };
  }, [open]);

  const panel = isClient
    ? createPortal(
        <div
          id={panelId}
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          hidden={!open}
          className={`fixed inset-0 z-[80] flex flex-col bg-surface-base lg:hidden ${
            open
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          } transition-opacity duration-(--duration-settled) ease-exit motion-reduce:transition-none`}
        >
          <div className="flex h-14 shrink-0 items-center justify-between border-b border-line-hairline px-sm pt-[env(safe-area-inset-top)] sm:h-16">
            <div className="flex min-w-0 items-center gap-xs">
              <span className="block size-9 shrink-0 overflow-hidden rounded-full shadow-hairline">
                <Image
                  src="/images/logo/amour-du-cake-logo.webp"
                  alt=""
                  width={256}
                  height={256}
                  sizes="36px"
                  className="h-full w-full object-cover"
                />
              </span>
              <p className="truncate font-display text-base font-light text-ink-strong sm:text-lg">
                {siteName}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                buttonRef.current?.focus();
              }}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-field text-ink-strong focus-visible:outline-offset-2"
              aria-label="Close menu"
            >
              <span aria-hidden="true" className="relative block h-3 w-6">
                <span className="absolute left-0 top-1/2 block h-0.5 w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute left-0 top-1/2 block h-0.5 w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav
            aria-label="Main navigation"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-sm pt-sm"
          >
            <ul className="flex flex-col">
              {mainNav.map((item, index) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href} className="border-b border-line-hairline">
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive ? "page" : undefined}
                      className={`flex min-h-12 items-center gap-sm py-xs font-display text-[1.35rem] font-light leading-none focus-visible:outline-offset-4 sm:min-h-14 sm:text-[1.55rem] ${
                        isActive ? "text-ink-brand" : "text-ink-strong"
                      }`}
                    >
                      <span className="w-7 shrink-0 text-xs uppercase tracking-[0.16em] text-ink-muted tabular-nums sm:w-8">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 border-t border-line-hairline bg-surface-base px-sm pt-sm pb-[max(1rem,env(safe-area-inset-bottom))]">
            <Link
              href={orderCta.href}
              onClick={close}
              className="flex min-h-12 items-center justify-center rounded-frame bg-pink px-lg text-base font-medium tracking-[0.06em] text-ink-strong focus-visible:outline-offset-4 sm:min-h-14"
            >
              {orderCta.label}
            </Link>
            <p className="mt-xs text-center text-xs uppercase tracking-[0.16em] text-ink-muted">
              Custom cakes · {siteCity}
            </p>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-controls={panelId}
        aria-haspopup="dialog"
        className="relative z-[90] inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-field text-ink-strong focus-visible:outline-offset-2 lg:hidden"
      >
        <span className="sr-only">
          {open ? "Close menu" : "Open menu"}
        </span>
        <span aria-hidden="true" className="relative block h-[14px] w-6">
          <span
            className={`absolute left-0 block h-0.5 w-full bg-current transition-transform duration-(--duration-settled) ease-exit motion-reduce:transition-none ${
              open ? "top-[6px] rotate-45" : "top-0"
            }`}
          />
          <span
            className={`absolute left-0 top-[6px] block h-0.5 w-full bg-current transition-opacity duration-(--duration-quick) ease-exit motion-reduce:transition-none ${
              open ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute left-0 block h-0.5 w-full bg-current transition-transform duration-(--duration-settled) ease-exit motion-reduce:transition-none ${
              open ? "top-[6px] -rotate-45" : "top-[12px]"
            }`}
          />
        </span>
      </button>
      {panel}
    </>
  );
}
