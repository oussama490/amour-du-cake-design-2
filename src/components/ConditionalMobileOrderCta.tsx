"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerReducedMotion() {
  return false;
}

function isModalOpen() {
  const modals = document.querySelectorAll<HTMLElement>(
    '[aria-modal="true"]',
  );
  for (const modal of modals) {
    if (modal.hasAttribute("hidden")) continue;
    if (modal.getAttribute("aria-hidden") === "true") continue;
    const style = window.getComputedStyle(modal);
    if (style.visibility === "hidden" || style.display === "none") continue;
    if (modal.classList.contains("invisible")) continue;
    return true;
  }
  return false;
}

/** True when a protected control overlaps the floating CTA collision band. */
function protectedOverlapsCtaBand() {
  const viewH = window.innerHeight;
  /* Button sits at bottom: 12px offset + ~50px height + lead so text is not covered. */
  const ctaTop = viewH - (12 + 50 + 28);
  const nodes = document.querySelectorAll(
    "[data-atelier-play], [data-float-cta-band]",
  );
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.top < ctaTop && rect.bottom > ctaTop && rect.top < viewH) {
      return true;
    }
  }
  return false;
}

/**
 * Compact mobile-only floating request CTA — not a full-width banner.
 * Hidden near competing inline actions, video controls, final CTA and footer.
 */
export default function ConditionalMobileOrderCta() {
  const pathname = usePathname();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );
  const [heroCtaVisible, setHeroCtaVisible] = useState(true);
  const [hideZoneVisible, setHideZoneVisible] = useState(false);
  const [bandBlocked, setBandBlocked] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    if (pathname === "/commander") return;

    const heroCta = document.querySelector("[data-hero-primary-cta]");
    const hideTargets = [
      ...document.querySelectorAll("[data-float-cta-hide]"),
      document.querySelector("[data-final-cta]"),
      document.querySelector("footer"),
    ].filter(Boolean) as Element[];

    const observers: IntersectionObserver[] = [];
    const hideVisibility = new Map<Element, boolean>();

    if (heroCta) {
      const io = new IntersectionObserver(
        ([entry]) => setHeroCtaVisible(Boolean(entry?.isIntersecting)),
        { threshold: 0 },
      );
      io.observe(heroCta);
      observers.push(io);
    }

    if (hideTargets.length > 0) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            hideVisibility.set(entry.target, entry.isIntersecting);
          }
          setHideZoneVisible([...hideVisibility.values()].some(Boolean));
        },
        { threshold: 0 },
      );
      hideTargets.forEach((el) => {
        hideVisibility.set(el, false);
        io.observe(el);
      });
      observers.push(io);
    }

    const syncBand = () => setBandBlocked(protectedOverlapsCtaBand());
    syncBand();
    window.addEventListener("scroll", syncBand, { passive: true });
    window.addEventListener("resize", syncBand);

    const syncModal = () => setModalOpen(isModalOpen());
    syncModal();
    const mutation = new MutationObserver(syncModal);
    mutation.observe(document.body, {
      attributes: true,
      attributeFilter: ["hidden", "class", "aria-hidden", "style"],
      childList: true,
      subtree: true,
    });

    return () => {
      observers.forEach((io) => io.disconnect());
      mutation.disconnect();
      window.removeEventListener("scroll", syncBand);
      window.removeEventListener("resize", syncBand);
    };
  }, [pathname]);

  if (pathname === "/commander") return null;

  const visible =
    !heroCtaVisible && !hideZoneVisible && !bandBlocked && !modalOpen;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 z-40 flex justify-center md:hidden"
      style={{ bottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
      aria-hidden={!visible}
    >
      <Link
        href="/commander"
        tabIndex={visible ? 0 : -1}
        className={`pointer-events-auto inline-flex min-h-[50px] w-[80vw] max-w-[320px] items-center justify-center rounded-frame border border-line-hairline bg-pink px-md text-sm font-medium tracking-[0.04em] text-ink-strong shadow-hairline transition-[opacity,transform,background-color] duration-(--duration-settled) ease-exit hover:bg-pink-hover focus-visible:outline-offset-4 motion-reduce:transition-[opacity,background-color] ${
          visible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-[8px] opacity-0 motion-reduce:translate-y-0"
        } ${reducedMotion ? "translate-y-0" : ""}`}
      >
        Create my cake
      </Link>
    </div>
  );
}
