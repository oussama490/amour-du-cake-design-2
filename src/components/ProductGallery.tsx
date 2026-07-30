"use client";

import Image from "next/image";
import { createPortal } from "react-dom";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
  type TouchEvent,
} from "react";
import type { Product, ProductImage } from "@/data/products";

type ProductGalleryProps = {
  product: Product;
};

const AUTOPLAY_DELAY = 4000;
const TRANSITION_DURATION = 350;
const MAX_ZOOM = 4;
const ZOOM_STEP = 2.2;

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

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function distanceBetween(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

export default function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.images;
  const count = images.length;
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const [zoom, setZoom] = useState({ scale: 1, x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);
  const labelId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const openTriggerRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activePointers = useRef(new Map<number, { x: number; y: number }>());
  const pinchStartDistance = useRef<number | null>(null);
  const pinchStartScale = useRef(1);
  const dragOrigin = useRef<{ x: number; y: number; zoomX: number; zoomY: number } | null>(null);
  const dragMoved = useRef(false);
  const lastTapAt = useRef(0);
  const lastPointerType = useRef<string>("mouse");

  useEffect(() => {
    setMounted(true);
  }, []);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const current = images[index] ?? images[0];

  const resetZoom = useCallback(() => {
    setZoom({ scale: 1, x: 0, y: 0 });
    activePointers.current.clear();
    pinchStartDistance.current = null;
    dragOrigin.current = null;
  }, []);

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
      resetZoom();
    },
    [count, resetZoom],
  );

  const openLightbox = (trigger: HTMLElement) => {
    openTriggerRef.current = trigger;
    resetZoom();
    setLightbox(true);
  };

  const closeLightbox = useCallback(() => {
    setLightbox(false);
    resetZoom();
  }, [resetZoom]);

  /* Défilement automatique de la grande photo : un seul minuteur, recréé à
     chaque changement d'index (auto ou manuel), aucune rotation si 1 photo. */
  const suspended = reducedMotion || hovered || lightbox || count < 2;
  useEffect(() => {
    if (suspended) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, AUTOPLAY_DELAY);
    return () => window.clearInterval(id);
  }, [index, suspended, count]);

  useEffect(() => {
    if (!lightbox) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const id = window.setTimeout(() => closeButtonRef.current?.focus(), 0);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      window.clearTimeout(id);
      document.removeEventListener("keydown", onKey);
      (openTriggerRef.current ?? previouslyFocused)?.focus();
    };
  }, [lightbox, go, index, closeLightbox]);

  const onGalleryKeyDown = (event: ReactKeyboardEvent) => {
    if (lightbox || count < 2) return;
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
    if (touchStartX.current === null || count < 2) return;
    const delta = (event.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    go(delta < 0 ? index + 1 : index - 1);
  };

  const toggleZoomAt = () => {
    setZoom((current) =>
      current.scale > 1 ? { scale: 1, x: 0, y: 0 } : { scale: ZOOM_STEP, x: 0, y: 0 },
    );
  };

  const onStagePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    activePointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });
    dragMoved.current = false;
    lastPointerType.current = event.pointerType;

    if (activePointers.current.size === 2) {
      const points = [...activePointers.current.values()];
      pinchStartDistance.current = distanceBetween(points[0], points[1]);
      pinchStartScale.current = zoom.scale;
      dragOrigin.current = null;
    } else if (activePointers.current.size === 1 && zoom.scale > 1) {
      dragOrigin.current = {
        x: event.clientX,
        y: event.clientY,
        zoomX: zoom.x,
        zoomY: zoom.y,
      };
    }
  };

  const onStagePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!activePointers.current.has(event.pointerId)) return;
    activePointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (activePointers.current.size === 2 && pinchStartDistance.current) {
      const points = [...activePointers.current.values()];
      const distance = distanceBetween(points[0], points[1]);
      const nextScale = clamp(
        pinchStartScale.current * (distance / pinchStartDistance.current),
        1,
        MAX_ZOOM,
      );
      setZoom((current) => ({ ...current, scale: nextScale }));
      dragMoved.current = true;
      return;
    }

    if (dragOrigin.current && zoom.scale > 1) {
      const dx = event.clientX - dragOrigin.current.x;
      const dy = event.clientY - dragOrigin.current.y;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) dragMoved.current = true;
      setZoom((current) => ({
        ...current,
        x: dragOrigin.current!.zoomX + dx / current.scale,
        y: dragOrigin.current!.zoomY + dy / current.scale,
      }));
    }
  };

  const endPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    activePointers.current.delete(event.pointerId);
    if (activePointers.current.size < 2) {
      if (pinchStartDistance.current && zoom.scale <= 1.05) {
        setZoom({ scale: 1, x: 0, y: 0 });
      }
      pinchStartDistance.current = null;
    }
    if (activePointers.current.size === 0) {
      dragOrigin.current = null;

      if (event.pointerType === "touch" && !dragMoved.current) {
        const now = Date.now();
        if (now - lastTapAt.current < 300) {
          toggleZoomAt();
          lastTapAt.current = 0;
        } else {
          lastTapAt.current = now;
        }
      }
    }
  };

  const onStageClick = () => {
    if (dragMoved.current) {
      dragMoved.current = false;
      return;
    }
    // Sur tactile, seul le double-tap zoome (voir endPointer) ; un simple tap
    // ne doit pas déclencher de zoom inattendu pendant la navigation.
    if (lastPointerType.current === "touch") return;
    toggleZoomAt();
  };

  if (!current) return null;

  const fit = product.imageFit === "cover" ? "cover" : "contain";
  const useContain = fit === "contain" || product.imageRatio === "4 / 5";

  const renderImage = (image: ProductImage, priority: boolean, sizes: string) => {
    const imageIndex = images.findIndex((item) => item.src === image.src);
    if (failed[imageIndex]) {
      return (
        <div
          className="h-full w-full bg-surface-frame"
          aria-hidden="true"
        />
      );
    }
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes}
        className={`photo-framed h-full w-full ${useContain ? "object-contain" : "object-cover"}`}
        style={
          {
            "--photo-pos-mobile": image.positionMobile ?? image.positionDesktop ?? "50% 42%",
            "--photo-pos-desktop": image.positionDesktop ?? image.positionMobile ?? "50% 42%",
          } as CSSProperties
        }
        onError={() => setFailed((prev) => ({ ...prev, [imageIndex]: true }))}
      />
    );
  };

  return (
    <div className="w-full" onKeyDown={onGalleryKeyDown}>
      <div
        className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-frame bg-surface-mat shadow-hairline"
        style={{ aspectRatio: "4 / 5", maxHeight: "min(64vh, 620px)" }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <div className="absolute inset-0">
          {images.map((image, imageIndex) => (
            <button
              key={image.src}
              type="button"
              onClick={(event) => openLightbox(event.currentTarget)}
              aria-hidden={imageIndex !== index}
              tabIndex={imageIndex === index ? 0 : -1}
              className={`absolute inset-0 block h-full w-full cursor-zoom-in bg-surface-frame transition-opacity ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                imageIndex === index ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
              style={{ transitionDuration: `${TRANSITION_DURATION}ms` }}
              aria-labelledby={labelId}
            >
              {renderImage(
                image,
                imageIndex < 3,
                "(min-width: 1024px) 560px, 92vw",
              )}
            </button>
          ))}
        </div>
        <span className="sr-only" id={labelId}>
          Enlarge {current.alt}
        </span>

        <button
          type="button"
          onClick={(event) => openLightbox(event.currentTarget)}
          aria-label="Enlarge photo"
          className="absolute bottom-sm right-sm z-10 inline-flex size-11 items-center justify-center rounded-full bg-ink-inverse/90 text-ink-brand shadow-hairline transition-colors duration-(--duration-quick) ease-exit hover:bg-ink-inverse"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" strokeWidth="1.6" />
            <path d="M17 17l-4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M8.5 6v5M6 8.5h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
        </button>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="absolute left-sm top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-frame bg-ink-inverse/92 text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-ink-inverse"
              aria-label="Previous image"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="absolute right-sm top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-frame bg-ink-inverse/92 text-ink-brand transition-colors duration-(--duration-quick) ease-exit hover:bg-ink-inverse"
              aria-label="Next image"
            >
              →
            </button>
            <p className="pointer-events-none absolute bottom-sm left-sm z-10 rounded-field bg-ink-strong/70 px-xs py-1 text-xs tabular-nums text-ink-inverse">
              {index + 1} / {count}
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <ul className="mx-auto mt-sm flex max-w-[560px] gap-xs overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((image, imageIndex) =>
            failed[imageIndex] ? null : (
            <li key={image.src} className="shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIndex(imageIndex);
                  resetZoom();
                }}
                aria-pressed={imageIndex === index}
                aria-label={`View photo ${imageIndex + 1} of ${count}`}
                className={`relative block size-11 overflow-hidden rounded-field border transition-colors duration-(--duration-quick) ease-exit sm:size-14 ${
                  imageIndex === index ? "border-ink-brand" : "border-line-strong hover:border-ink-brand/50"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  sizes="56px"
                  className="h-full w-full object-cover"
                  priority
                />
              </button>
            </li>
            ),
          )}
        </ul>
      ) : null}

      {lightbox && mounted
        ? createPortal(
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label="Enlarged product gallery"
              className="fixed inset-0 z-[90] flex flex-col bg-ink-strong/95"
              onClick={closeLightbox}
            >
              <div className="flex items-center justify-between px-sm py-sm text-ink-inverse">
                <p className="text-sm tabular-nums" aria-live="polite">
                  {index + 1} / {count}
                </p>
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="inline-flex min-h-11 items-center justify-center rounded-frame px-md text-sm transition-colors duration-(--duration-quick) ease-exit hover:bg-ink-inverse/10"
                  onClick={closeLightbox}
                >
                  Close
                </button>
              </div>
              <div
                className="relative flex flex-1 items-center justify-center overflow-hidden px-sm pb-lg"
                onClick={(event) => event.stopPropagation()}
              >
                {count > 1 && zoom.scale === 1 ? (
                  <button
                    type="button"
                    onClick={() => go(index - 1)}
                    className="absolute left-sm top-1/2 z-10 size-11 -translate-y-1/2 rounded-frame bg-ink-inverse/92 text-ink-brand"
                    aria-label="Previous image"
                  >
                    ←
                  </button>
                ) : null}
                <div
                  ref={stageRef}
                  className="relative max-h-[80vh] w-full max-w-[640px] overflow-hidden rounded-frame bg-surface-frame"
                  style={{ aspectRatio: "4 / 5", touchAction: "none" }}
                  onPointerDown={onStagePointerDown}
                  onPointerMove={onStagePointerMove}
                  onPointerUp={endPointer}
                  onPointerCancel={endPointer}
                  onClick={onStageClick}
                >
                  <div
                    className="h-full w-full transition-transform duration-(--duration-quick) ease-exit"
                    style={{
                      transform: `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`,
                      cursor: zoom.scale > 1 ? "grab" : "zoom-in",
                    }}
                  >
                    {renderImage(current, false, "80vw")}
                  </div>
                </div>
                {count > 1 && zoom.scale === 1 ? (
                  <button
                    type="button"
                    onClick={() => go(index + 1)}
                    className="absolute right-sm top-1/2 z-10 size-11 -translate-y-1/2 rounded-frame bg-ink-inverse/92 text-ink-brand"
                    aria-label="Next image"
                  >
                    →
                  </button>
                ) : null}
              </div>
              <p className="pb-sm text-center text-xs text-ink-inverse/70">
                Double-tap or click to zoom · Escape to close
              </p>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
