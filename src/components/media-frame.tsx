import Image from "next/image";
import { sitePath } from "@/lib/site-path";
import type { MediaAsset } from "@/types/media";

type MediaFrameProps = {
  label: string;
  location: string;
  width: number;
  height: number;
  asset?: MediaAsset;
  className?: string;
  priority?: boolean;
};

export function MediaFrame({
  label,
  location,
  width,
  height,
  asset,
  className = "",
  priority = false,
}: MediaFrameProps) {
  const ratio = `${width} / ${height}`;

  return (
    <figure
      className={`media-frame ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {asset?.kind === "image" ? (
        <Image
          src={sitePath(asset.src)}
          alt={asset.alt}
          fill
          priority={priority}
          sizes="(max-width: 760px) 100vw, 50vw"
          unoptimized
        />
      ) : asset?.kind === "video" ? (
        <video
          controls
          preload="metadata"
          poster={asset.poster ? sitePath(asset.poster) : undefined}
          aria-label={asset.title}
        >
          <source src={sitePath(asset.src)} />
          Tu navegador no puede reproducir este video.
        </video>
      ) : (
        <div className="media-frame__placeholder">
          <span className="media-frame__icon" aria-hidden="true">
            <svg viewBox="0 0 48 48" fill="none">
              <rect
                x="5"
                y="8"
                width="38"
                height="32"
                rx="3"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <circle cx="17" cy="19" r="3" fill="currentColor" />
              <path
                d="m8 35 11-10 7 6 6-5 8 8"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </span>
          <span className="media-frame__label">{label}</span>
          <span className="media-frame__spec">
            {width} × {height} px
          </span>
          <code>{location}</code>
        </div>
      )}
      <figcaption className="sr-only">
        {asset
          ? asset.kind === "image"
            ? asset.alt
            : asset.title
          : `${label}. Formato recomendado: ${width} por ${height} píxeles. Archivo: ${location}.`}
      </figcaption>
    </figure>
  );
}
