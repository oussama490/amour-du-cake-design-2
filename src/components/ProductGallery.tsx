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
  type TouchEvent,
} from "react";
import type { Product, ProductImage } from "@/data/products";

type ProductGalleryProps = {
  product: Product;
};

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

export default function ProductGallery({ product }: ProductGalleryProps) {
  const images = product.images;
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [failed, setFailed] = useState<Record<number, boolean>>({});
  const touchStartX = useRef<number | null>(null);
  const labelId = useId();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    getServerReducedMotion,
  );

  const current = images[index] ?? images[0];
  const count = images.length;

  const go = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(false);
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    };
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [lightbox, go, index]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (lightbox) return;
      if (event.key === "ArrowRight" && count > 1) go(index + 1);
      if (event.key === "ArrowLeft" && count > 1) go(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, go, index, lightbox]);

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

  if (!current) return null;

  const fit = product.imageFit === "cover" ? "cover" : "contain";
  // Prefer contain when vertical cakes risk cropping
  const useContain = fit === "contain" || product.imageRatio === "4 / 5";

  const renderImage = (image: ProductImage, priority: boolean) => {
    const imageIndex = images.findIndex((item) => item.src === image.src);
    if (failed[imageIndex]) {
      return (
        <div className="flex h-full items-center justify-center bg-surface-frame px-md text-center text-sm text-ink-muted">
          Image temporairement indisponible
        </div>
      );
    }
    return (
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes="(min-width: 1024px) 520px, 92vw"
        className={`photo-framed h-full w-full ${
          useContain ? "object-contain" : "object-cover"
        } transition-opacity duration-(--duration-slow) ease-exit ${
          reducedMotion ? "" : ""
        }`}
        style={
          {
            "--photo-pos-mobile":
              image.positionMobile ?? image.positionDesktop ?? "50% 42%",
            "--photo-pos-desktop":
              image.positionDesktop ?? image.positionMobile ?? "50% 42%",
          } as CSSProperties
        }
        onError={() =>
          setFailed((prev) => ({ ...prev, [imageIndex]: true }))
        }
      />
    );
  };

  return (
    <div className="w-full">
      <div
        className="relative mx-auto w-full max-w-[520px] overflow-hidden rounded-frame bg-surface-mat shadow-hairline"
        style={{
          aspectRatio: "4 / 5",
          maxHeight: "min(68vh, 660px)",
        }}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <button
          type="button"
          onClick={() => setLightbox(true)}
          className="absolute inset-0 block w-full bg-surface-frame"
          aria-labelledby={labelId}
        >
          <span className="sr-only" id={labelId}>
            Agrandir {current.alt}
          </span>
          {renderImage(current, true)}
        </button>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              className="absolute left-sm top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-frame bg-ink-inverse/92 text-ink-brand md:inline-flex"
              aria-label="Image précédente"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              className="absolute right-sm top-1/2 z-10 hidden size-11 -translate-y-1/2 items-center justify-center rounded-frame bg-ink-inverse/92 text-ink-brand md:inline-flex"
              aria-label="Image suivante"
            >
              →
            </button>
            <p className="absolute bottom-sm right-sm rounded-field bg-ink-strong/70 px-xs py-1 text-xs text-ink-inverse">
              {index + 1} / {count}
            </p>
          </>
        ) : null}
      </div>

      {count > 1 ? (
        <ul className="mx-auto mt-sm flex max-w-[520px] gap-xs overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {images.map((image, imageIndex) => (
            <li key={image.src} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-pressed={imageIndex === index}
                aria-label={`Image ${imageIndex + 1}`}
                className={`relative block size-14 overflow-hidden rounded-field border sm:size-16 ${
                  imageIndex === index
                    ? "border-ink-brand"
                    : "border-line-strong"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={image.width}
                  height={image.height}
                  sizes="64px"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      {lightbox ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse"
          className="fixed inset-0 z-[90] flex flex-col bg-ink-strong/93"
          onClick={() => setLightbox(false)}
        >
          <div className="flex items-center justify-between px-sm py-sm text-ink-inverse">
            <p className="text-sm">
              {index + 1} / {count}
            </p>
            <button
              type="button"
              className="min-h-11 px-md text-sm"
              onClick={() => setLightbox(false)}
            >
              Fermer
            </button>
          </div>
          <div
            className="relative flex flex-1 items-center justify-center px-sm pb-lg"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {count > 1 ? (
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="absolute left-sm top-1/2 z-10 size-11 -translate-y-1/2 rounded-frame bg-ink-inverse/92 text-ink-brand"
                aria-label="Image précédente"
              >
                ←
              </button>
            ) : null}
            <div
              className="relative max-h-[78vh] w-full max-w-lg overflow-hidden rounded-frame bg-surface-frame"
              style={{ aspectRatio: "4 / 5" }}
            >
              {renderImage(current, false)}
            </div>
            {count > 1 ? (
              <button
                type="button"
                onClick={() => go(index + 1)}
                className="absolute right-sm top-1/2 z-10 size-11 -translate-y-1/2 rounded-frame bg-ink-inverse/92 text-ink-brand"
                aria-label="Image suivante"
              >
                →
              </button>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
