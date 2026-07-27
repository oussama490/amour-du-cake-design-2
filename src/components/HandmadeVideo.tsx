"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

type HandmadeVideoProps = {
  className?: string;
};

function subscribeReducedMotion(onStoreChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Vidéo atelier — fichier réel /public/videos/handmade.mp4 (H.264 High/AAC,
 * faststart, 720×1280, ~1min42). Ratio réel respecté (portrait) : object-fit
 * contain, aucun recadrage. Autoplay muet dès que la section devient visible.
 */
export default function HandmadeVideo({ className = "" }: HandmadeVideoProps) {
  const rootRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inView, setInView] = useState(false);
  const labelId = useId();
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !inView || reducedMotion || failed) return;

    let cancelled = false;
    const tryPlay = async () => {
      try {
        video.muted = true;
        await video.play();
        if (!cancelled) setPlaying(true);
      } catch {
        if (!cancelled) setPlaying(false);
      }
    };
    void tryPlay();
    return () => {
      cancelled = true;
    };
  }, [inView, reducedMotion, failed]);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  return (
    <figure
      ref={rootRef}
      className={`mx-auto w-full max-w-[420px] overflow-hidden rounded-frame bg-[#f0ebe4] shadow-hairline ${className}`}
    >
      <div className="relative w-full" style={{ aspectRatio: "720 / 1280" }}>
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-sm px-md text-center">
            <p className="font-display text-xl font-light text-ink-strong">
              Vidéo temporairement indisponible
            </p>
            <p className="max-w-[36ch] text-sm leading-relaxed text-ink-muted">
              Le travail artisanal se poursuit dans l&apos;atelier.
            </p>
          </div>
        ) : (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 block h-full w-full object-contain"
              muted
              playsInline
              loop
              autoPlay={!reducedMotion}
              preload="metadata"
              poster="/images/cakes/cake-02.webp"
              aria-label="Préparation artisanale d'un gâteau Amour du Cake"
              aria-labelledby={labelId}
              onError={() => setFailed(true)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            >
              <source src="/videos/handmade.mp4" type="video/mp4" />
              Votre navigateur ne prend pas en charge cette vidéo.
            </video>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-strong/30 to-transparent p-sm pt-xl">
              <div className="pointer-events-auto">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-pressed={playing}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-frame bg-ink-inverse/92 px-md text-sm font-medium text-ink-brand"
                >
                  {playing ? "Pause" : "Lecture"}
                </button>
              </div>
            </div>
          </>
        )}
      </div>
      <figcaption id={labelId} className="sr-only">
        Vidéo de l&apos;atelier Amour du Cake : préparation artisanale.
      </figcaption>
    </figure>
  );
}
