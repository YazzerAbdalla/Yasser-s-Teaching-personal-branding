/**
 * @fileoverview ExpandableImage — wraps an image in an accessible zoom button
 * with a "view" affordance, opening the reusable Lightbox on click.
 */

import { type Ref, useState } from "react";
import { useSite } from "../context/SiteContext";
import Lightbox from "./Lightbox";

interface ExpandableImageProps {
  /** Image source (root-absolute path for public/ assets). */
  src: string;
  /** Accessible description shown as the button label and lightbox dialog label. */
  alt: string;
  /** Extra classes applied to the wrapping button (e.g. `hero-ph`). */
  className?: string;
  /** Extra classes applied to the <img> (e.g. reveal/parallax helpers). */
  imgClassName?: string;
  /** Forwarded to the <img> — used by callers to attach scroll-reveal hooks. */
  imgRef?: Ref<HTMLImageElement>;
  width?: number;
  height?: number;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
  decoding?: "async" | "sync" | "auto";
}

/**
 * ExpandableImage component — renders the image inside a full-area button.
 * Clicking the button (or its view hint) opens the shared Lightbox.
 */
export default function ExpandableImage({
  src,
  alt,
  className,
  imgClassName,
  imgRef,
  width,
  height,
  loading,
  fetchPriority,
  decoding,
}: ExpandableImageProps) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`ximg${className ? ` ${className}` : ""}`}
        onClick={() => setOpen(true)}
        aria-label={`${t("view_image")}: ${alt}`}
      >
        <img
          ref={imgRef}
          className={imgClassName}
          src={src}
          alt={alt}
          aria-hidden="true"
          width={width}
          height={height}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding={decoding}
        />
        <span className="ximg-hint" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M15 3h6v6M21 3l-7 7M9 21H3v-6M3 21l7-7" />
          </svg>
          <span className="ximg-hint-text">{t("view_image")}</span>
        </span>
      </button>
      {open ? (
        <Lightbox src={src} alt={alt} onClose={() => setOpen(false)} />
      ) : null}
    </>
  );
}
