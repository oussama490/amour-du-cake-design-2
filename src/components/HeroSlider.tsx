"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import {
  AUTOPLAY_DELAY,
  TRANSITION_DURATION,
  heroSlides,
} from "@/data/hero";
import Button from "./Button";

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

function Chevron({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={dir === "prev" ? "M11 4L6 9l5 5" : "M7 4l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Hero: mobile copy-first + larger premium cake imagery;
 * desktop text-left / photo-right composition preserved.
 */
export default function HeroSlider() {
  const slides = heroSlides;
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const labelId = useId();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const onVisibility = () => setTabHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const suspended = reducedMotion || hovered || focused || tabHidden || count < 2;

  useEffect(() => {
    if (suspended) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_DELAY);
    return () => window.clearInterval(id);
  }, [index, suspended, count]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    }
  };

  const onTouchStart = (event: TouchEvent) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };

  const onTouchEnd = (event: TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    go(delta < 0 ? index + 1 : index - 1);
  };

  const current = slides[index] ?? slides[0];
  if (!current) return null;

  const dots = (
    <div className="flex items-center gap-1">
      {slides.map((slide, slideIndex) => (
        <button
          key={slide.id}
          type="button"
          aria-label={`Go to photo ${slideIndex + 1}`}
          aria-current={slideIndex === index ? "true" : undefined}
          onClick={() => setIndex(slideIndex)}
          className="relative z-10 inline-flex h-11 w-11 items-center justify-center"
        >
          <span
            className={`block h-1.5 rounded-full transition-all duration-(--duration-settled) ${
              slideIndex === index
                ? "w-7 bg-ink-brand"
                : "w-1.5 bg-line-strong"
            }`}
          />
        </button>
      ))}
    </div>
  );

  const edgeBtn =
    "pointer-events-auto inline-flex size-11 items-center justify-center rounded-frame border border-line-hairline bg-surface-brand/92 text-ink-brand shadow-hairline backdrop-blur-[2px] transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush";

  return (
    <section
      ref={rootRef}
      data-hero-slider
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      className="w-full outline-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) {
          setFocused(false);
        }
      }}
      onKeyDown={onKeyDown}
    >
      <div className="w-full bg-surface-brand">
        <div className="mx-auto grid w-full max-w-[1360px] lg:min-h-[520px] lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-stretch">
          <div className="relative z-10 order-1 flex flex-col justify-center gap-sm px-sm pb-sm pt-md sm:px-[18px] sm:gap-md lg:gap-lg lg:px-lg lg:py-xl">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Cakes made for you
              </p>
              <h1
                id={labelId}
                className="mt-sm font-display text-[clamp(1.75rem,1.25rem+2vw,2.85rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink-strong"
              >
                Your idea becomes a one-of-a-kind creation
              </h1>
              <p className="mt-sm max-w-[42ch] text-base leading-relaxed text-ink-muted">
                A personalized cake atelier in Montreal. Customize the theme,
                colours and details to celebrate your moment your way.
              </p>
            </div>

            <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
              <div data-hero-primary-cta>
                <Button href="/commander" size="lg">
                  Create my cake
                </Button>
              </div>
              <Button href="/creations" variant="outline" size="lg">
                Browse creations
              </Button>
            </div>

            {/* Desktop slider chrome — kept in the copy column */}
            <div className="hidden flex-wrap items-center gap-sm lg:flex">
              <p
                className="text-sm tabular-nums text-ink-muted"
                aria-live="polite"
              >
                {index + 1} / {count}
              </p>
              {dots}
              <div className="ml-auto flex gap-xs">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className="relative z-10 inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
                  aria-label="Previous photo"
                >
                  <Chevron dir="prev" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="relative z-10 inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
                  aria-label="Next photo"
                >
                  <Chevron dir="next" />
                </button>
              </div>
            </div>
          </div>

          {/*
            Mobile: ~88vw premium image plane + edge controls.
            Desktop: full grid cell, unchanged.
          */}
          <div
            className="relative order-2 px-0 pb-md lg:pb-0"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="relative mx-auto w-[90vw] max-w-[440px] aspect-[4/5] sm:w-[88vw] lg:mx-0 lg:aspect-auto lg:h-full lg:w-full lg:max-w-none lg:min-h-[520px] lg:max-h-[600px]"
            >
              {slides.map((slide, slideIndex) => {
                const active = slideIndex === index;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!active}
                    className={`absolute inset-0 overflow-hidden ${active ? "opacity-100" : "opacity-0"} ${
                      active ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    style={
                      {
                        backgroundColor: slide.backgroundColor ?? "#FFFBF8",
                        transitionProperty: "opacity",
                        transitionDuration: `${TRANSITION_DURATION}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)",
                        "--photo-pos-mobile": slide.mobileObjectPosition,
                        "--photo-pos-desktop": slide.objectPosition,
                      } as CSSProperties
                    }
                  >
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      sizes="(min-width: 1024px) 56vw, 90vw"
                      priority={slideIndex === 0}
                      loading={slideIndex === 0 ? undefined : "eager"}
                      className="photo-framed object-contain p-0 scale-[1.06] lg:scale-100 lg:p-lg motion-reduce:transition-none"
                    />
                  </div>
                );
              })}

              {/* Mobile: prev/next on image edges */}
              <div className="pointer-events-none absolute inset-y-0 left-0 right-0 z-10 flex items-center justify-between px-1 lg:hidden">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className={edgeBtn}
                  aria-label="Previous photo"
                >
                  <Chevron dir="prev" />
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className={edgeBtn}
                  aria-label="Next photo"
                >
                  <Chevron dir="next" />
                </button>
              </div>
            </div>

            {/* Mobile: compact counter + dots under the image */}
            <div className="mt-sm flex items-center justify-center gap-sm lg:hidden">
              <p
                className="text-sm tabular-nums text-ink-muted"
                aria-live="polite"
              >
                {index + 1} / {count}
              </p>
              {dots}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
