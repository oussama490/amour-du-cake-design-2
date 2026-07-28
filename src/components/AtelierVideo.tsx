"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";

type AtelierVideoProps = {
  className?: string;
  src?: string;
  poster?: string;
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
 * Portrait atelier video (9:16). Never stretched or cropped.
 * Prefers web-optimized muted H.264 Main (`handmade-web.mp4`, 540×960).
 * Source loads only near viewport. Muted in-view autoplay unless reduced-motion.
 */
export default function AtelierVideo({
  className = "",
  src = "/videos/handmade-web.mp4",
  poster = "/images/atelier/atelier-poster.webp",
}: AtelierVideoProps) {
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
    if (!video) {
      setInView(true);
      return;
    }
    if (video.paused) {
      try {
        video.muted = true;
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
      data-float-cta-band
      className={`w-full overflow-hidden rounded-frame bg-surface-frame shadow-hairline ${className}`}
    >
      <div
        className="relative mx-auto w-full max-w-[min(100%,280px)] sm:max-w-[320px] lg:max-w-[300px]"
        style={{ aspectRatio: "9 / 16" }}
      >
        {failed ? (
          <>
            <Image
              src={poster}
              alt=""
              fill
              sizes="320px"
              className="object-contain p-xs"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 bg-surface-brand/90 px-sm py-sm text-center">
              <p className="text-sm text-ink-muted">
                Video preview unavailable in this browser.
              </p>
            </div>
          </>
        ) : inView ? (
          <>
            <video
              ref={videoRef}
              className="absolute inset-0 block h-full w-full object-contain"
              src={src}
              muted
              playsInline
              loop
              preload="metadata"
              poster={poster}
              aria-label="Handmade preparation in the Amour du Cake atelier"
              aria-labelledby={labelId}
              onError={() => setFailed(true)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-center p-sm">
              <button
                type="button"
                data-atelier-play
                onClick={togglePlay}
                aria-pressed={playing}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-frame border border-line-hairline bg-surface-brand px-md text-sm font-medium text-ink-strong shadow-hairline"
              >
                {playing ? "Pause" : "Play"}
              </button>
            </div>
          </>
        ) : (
          <>
            <Image
              src={poster}
              alt=""
              fill
              sizes="320px"
              className="object-contain p-xs"
              loading="lazy"
            />
            <div className="absolute inset-x-0 bottom-0 flex justify-center p-sm">
              <button
                type="button"
                data-atelier-play
                onClick={() => {
                  setInView(true);
                }}
                className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-frame border border-line-hairline bg-surface-brand px-md text-sm font-medium text-ink-strong shadow-hairline"
              >
                Play
              </button>
            </div>
          </>
        )}
      </div>
      <figcaption id={labelId} className="sr-only">
        Amour du Cake atelier video: handmade preparation in portrait format.
      </figcaption>
    </figure>
  );
}
