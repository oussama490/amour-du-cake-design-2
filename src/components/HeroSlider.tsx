"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { AUTOPLAY_DELAY, heroSlides } from "@/data/hero";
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

/**
 * Hero éditorial split : texte séparé de la photo, object-fit contain,
 * autoplay 4000 ms, aucune bande bordeaux latérale.
 */
export default function HeroSlider() {
  const slides = heroSlides;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const interactedUntil = useRef(0);
  const pauseTimer = useRef<number | null>(null);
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
      setIndex(((next % slides.length) + slides.length) % slides.length);
    },
    [slides.length],
  );

  const markInteracted = useCallback(() => {
    interactedUntil.current = Date.now() + 8000;
    setPaused(true);
    if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    pauseTimer.current = window.setTimeout(() => {
      interactedUntil.current = 0;
      setPaused(false);
    }, 8000);
  }, []);

  useEffect(() => {
    return () => {
      if (pauseTimer.current) window.clearTimeout(pauseTimer.current);
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || paused || slides.length < 2) return;

    const id = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      if (Date.now() < interactedUntil.current) return;
      setIndex((current) => (current + 1) % slides.length);
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(id);
  }, [reducedMotion, paused, slides.length]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!rootRef.current?.contains(document.activeElement)) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        markInteracted();
        go(index + 1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        markInteracted();
        go(index - 1);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, index, markInteracted]);

  return (
    <section
      ref={rootRef}
      data-hero-slider
      tabIndex={0}
      aria-roledescription="carousel"
      aria-labelledby={labelId}
      className="w-full outline-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (Date.now() >= interactedUntil.current) setPaused(false);
      }}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (
          Date.now() >= interactedUntil.current &&
          !event.currentTarget.contains(event.relatedTarget as Node)
        ) {
          setPaused(false);
        }
      }}
    >
      <div className="w-full bg-surface-brand">
        <div className="mx-auto grid w-full max-w-[1360px] lg:min-h-[600px] lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-stretch">
          {/* Texte — jamais superposé à la photo */}
          <div className="order-2 flex flex-col justify-center gap-md px-sm py-md sm:px-[18px] lg:order-1 lg:gap-lg lg:px-lg lg:py-xl">
            <div
              key={slides[index].id}
              className="motion-safe:animate-[entry-rise_700ms_var(--ease-exit)]"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                {slides[index].eyebrow}
              </p>
              <h1
                id={labelId}
                className="mt-sm font-display text-[clamp(1.7rem,1.15rem+2vw,2.65rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink-strong"
              >
                {slides[index].title}
              </h1>
              <p className="mt-sm max-w-[38ch] text-base leading-relaxed text-ink-muted">
                {slides[index].description}
              </p>
            </div>

            <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
              <Button href="/commander" size="lg">
                Créer mon gâteau
              </Button>
              <Button href="/creations" variant="outline" size="lg">
                Voir les créations
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-sm">
              <p
                className="text-sm tabular-nums text-ink-muted"
                aria-live="polite"
              >
                {index + 1} / {slides.length}
              </p>
              <div className="flex items-center gap-1">
                {slides.map((slide, slideIndex) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Aller au slide ${slideIndex + 1}`}
                    aria-current={slideIndex === index ? "true" : undefined}
                    onClick={() => {
                      markInteracted();
                      setIndex(slideIndex);
                    }}
                    className="inline-flex h-11 w-11 items-center justify-center"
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
              <div className="ml-auto hidden gap-xs lg:flex">
                <button
                  type="button"
                  onClick={() => {
                    markInteracted();
                    go(index - 1);
                  }}
                  className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
                  aria-label="Slide précédent"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => {
                    markInteracted();
                    go(index + 1);
                  }}
                  className="inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand"
                  aria-label="Slide suivant"
                >
                  →
                </button>
              </div>
            </div>
          </div>

          {/* Photo — contain, fond crème / flou de la même image */}
          <div
            className="order-1 lg:order-2"
            onTouchStart={(event) => {
              touchStartX.current = event.changedTouches[0]?.clientX ?? null;
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return;
              const delta =
                (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) < 40) return;
              markInteracted();
              go(delta < 0 ? index + 1 : index - 1);
            }}
          >
            <div className="relative h-[360px] w-full sm:h-[380px] lg:h-full lg:min-h-[600px] lg:max-h-[650px]">
              {slides.map((slide, slideIndex) => {
                const active = slideIndex === index;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!active}
                    className={`absolute inset-0 transition-opacity duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                    style={{
                      backgroundColor: slide.backgroundColor ?? "#f3ebe3",
                      ["--photo-pos-mobile" as string]:
                        slide.mobileObjectPosition,
                      ["--photo-pos-desktop" as string]: slide.objectPosition,
                    }}
                  >
                    <Image
                      src={slide.image}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      aria-hidden="true"
                      priority={slideIndex === 0}
                      className="scale-125 object-cover opacity-35 blur-2xl"
                      style={{ objectPosition: "50% 50%" }}
                    />
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      priority={slideIndex === 0}
                      className="photo-framed object-contain p-sm lg:p-md"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
