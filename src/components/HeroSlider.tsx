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

/**
 * Hero éditorial : texte fixe (explique le service immédiatement) + photo qui
 * défile toutes les 3 s en fondu de 500 ms. object-fit: contain partout, donc
 * chaque gâteau reste entier — jamais recadré. Un seul timer actif : il est
 * recréé à chaque changement d'index (auto ou manuel), ce qui le "réinitialise"
 * proprement après un clic, sans jamais empiler deux minuteurs.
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
    // `index` est inclus volontairement : tout changement (auto ou manuel)
    // recrée un minuteur unique, ce qui redémarre proprement le compte à 3 s.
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
        <div className="mx-auto grid w-full max-w-[1360px] lg:min-h-[560px] lg:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] lg:items-stretch">
          {/* Texte fixe — explique le service dès le premier écran, jamais superposé à la photo */}
          <div className="relative z-10 order-2 flex flex-col justify-center gap-md px-sm py-lg sm:px-[18px] lg:order-1 lg:gap-lg lg:px-lg lg:py-xl">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-brand">
                Des gâteaux créés pour vous
              </p>
              <h1
                id={labelId}
                className="mt-sm font-display text-[clamp(1.9rem,1.3rem+2.4vw,2.85rem)] font-light leading-[1.08] tracking-[-0.02em] text-ink-strong"
              >
                Votre idée devient une création unique
              </h1>
              <p className="mt-sm max-w-[42ch] text-base leading-relaxed text-ink-muted">
                Personnalisez le thème, les couleurs et les détails pour
                célébrer votre moment à votre façon.
              </p>
            </div>

            <div className="flex flex-col gap-sm sm:flex-row sm:flex-wrap">
              <Button href="/commander" size="lg">
                Créer mon gâteau
              </Button>
              <Button href="/creations" variant="outline" size="lg">
                Découvrir les créations
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-sm">
              <p
                className="text-sm tabular-nums text-ink-muted"
                aria-live="polite"
              >
                {index + 1} / {count}
              </p>
              <div className="flex items-center gap-1">
                {slides.map((slide, slideIndex) => (
                  <button
                    key={slide.id}
                    type="button"
                    aria-label={`Aller à la photo ${slideIndex + 1}`}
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
              <div className="ml-auto flex gap-xs">
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  className="relative z-10 inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
                  aria-label="Photo précédente"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M11 4L6 9l5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  className="relative z-10 inline-flex size-11 items-center justify-center rounded-frame border border-line-strong text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-accent-blush"
                  aria-label="Photo suivante"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 4l5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Photo — object-fit: contain, aucune bande décorative, aucun recadrage */}
          <div
            className="relative order-1 lg:order-2"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div className="relative h-[320px] w-full sm:h-[380px] lg:h-full lg:min-h-[560px] lg:max-h-[640px]">
              {slides.map((slide, slideIndex) => {
                const active = slideIndex === index;
                return (
                  <div
                    key={slide.id}
                    aria-hidden={!active}
                    className={`absolute inset-0 ${active ? "opacity-100" : "opacity-0"} ${
                      active ? "pointer-events-auto" : "pointer-events-none"
                    }`}
                    style={
                      {
                        backgroundColor: slide.backgroundColor ?? "#f3ebe3",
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
                      sizes="(min-width: 1024px) 56vw, 100vw"
                      priority={slideIndex === 0}
                      loading={slideIndex === 0 ? undefined : "eager"}
                      className="photo-framed object-contain p-md lg:p-lg motion-reduce:transition-none"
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
