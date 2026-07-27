import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { ImageFit } from "@/data/products";

type PhotoFrameProps = {
  src: string;
  alt: string;
  /** Dimensions réelles du fichier : utilisées pour le ratio intrinsèque et LCP. */
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  /** Largeur du passe-partout autour de la photographie. */
  mat?: "none" | "thin" | "wide";
  caption?: ReactNode;
  className?: string;
  imageClassName?: string;
  /**
   * Ratio CSS du cadre (ex. "4 / 5"). Quand il est fourni, l'image remplit
   * le cadre via `fit` sans changer la hauteur au chargement.
   */
  ratio?: string;
  fit?: ImageFit;
  /** object-position desktop, ex. "50% 48%" */
  positionDesktop?: string;
  /** object-position mobile ; repli sur desktop si absent */
  positionMobile?: string;
};

const matPadding = {
  none: "",
  thin: "p-xs",
  wide: "p-xs md:p-sm",
} as const;

/**
 * Traitement unique des photographies : passe-partout crème, filet fin et
 * fond blanc froid accordé à l'arrière-plan des prises de vue.
 * Fit et positions viennent des données de création (`cover` ou `contain`).
 */
export default function PhotoFrame({
  src,
  alt,
  width,
  height,
  sizes,
  priority = false,
  mat = "wide",
  caption,
  className = "",
  imageClassName = "",
  ratio,
  fit = "contain",
  positionDesktop = "50% 50%",
  positionMobile,
}: PhotoFrameProps) {
  const framed = Boolean(ratio);
  const mobilePosition = positionMobile ?? positionDesktop;

  const frameStyle = {
    "--photo-pos-desktop": positionDesktop,
    "--photo-pos-mobile": mobilePosition,
    ...(framed ? { aspectRatio: ratio } : {}),
  } as CSSProperties;

  return (
    <figure
      className={`rounded-frame bg-surface-mat shadow-hairline ${matPadding[mat]} ${className}`.trim()}
    >
      <div
        className={`overflow-hidden bg-surface-frame ${framed ? "relative w-full max-h-[min(52vh,420px)]" : ""}`}
        style={frameStyle}
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className={
            framed
              ? `absolute inset-0 h-full w-full photo-framed ${
                  fit === "cover" ? "object-cover" : "object-contain"
                } ${imageClassName}`.trim()
              : `h-auto w-full ${imageClassName}`.trim()
          }
        />
      </div>
      {caption ? (
        <figcaption className="px-2xs pt-xs text-xs uppercase tracking-[0.16em] text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
