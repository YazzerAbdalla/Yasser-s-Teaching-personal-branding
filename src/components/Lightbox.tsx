/**
 * @fileoverview Lightbox — accessible fullscreen image viewer.
 * Handles enter/exit transitions, Escape key, backdrop click, body scroll lock,
 * and focus management. Reused via ExpandableImage for every zoomable image.
 * Rendered into document.body via a portal so section-scoped CSS rules
 * (`.proof-gap img`, `.hero-ph img`, ancestor transforms, ...) can never leak
 * into the modal, and so `position: fixed` always covers the viewport.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSite } from "../context/SiteContext";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

interface LightboxProps {
  /** Image URL to display at full size. */
  src: string;
  /** Accessible image description (also used as the dialog label). */
  alt: string;
  /** Called once the exit transition has finished. */
  onClose: () => void;
}

/**
 * Lightbox component — renders a fixed overlay with the image, a close button,
 * and Escape / backdrop-click dismissal.
 */
export default function Lightbox({ src, alt, onClose }: LightboxProps) {
  const { t } = useSite();
  const reduceMotion = usePrefersReducedMotion();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  /** Close with a short exit transition, then notify the parent. */
  const requestClose = useCallback(() => {
    if (timerRef.current != null) return;
    setOpen(false);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onClose();
    }, reduceMotion ? 0 : 240);
  }, [onClose, reduceMotion]);

  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement | null;

    // Lock background scrolling while the lightbox is open.
    document.body.style.overflow = "hidden";

    const raf = requestAnimationFrame(() => setOpen(true));
    closeBtnRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      if (timerRef.current != null) window.clearTimeout(timerRef.current);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      prevActive?.focus();
    };
  }, [requestClose]);

  return createPortal(
    <div
      className={`lb${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      onClick={(e) => {
        if (e.target === e.currentTarget) requestClose();
      }}
    >
      <button
        ref={closeBtnRef}
        type="button"
        className="lb-close"
        onClick={requestClose}
        aria-label={t("view_close")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M18 6 6 18M6 6l12 12" />
        </svg>
      </button>
      <img className="lb-img" src={src} alt={alt} />
    </div>,
    document.body
  );
}
