"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type TouchEvent,
} from "react";
import styles from "./product-gallery.module.css";

export type GalleryImage = {
  src: string;
  alt: string;
  label: string;
};

const DEFAULT_PENDING_VIEWS = [
  "01 · Studio View",
  "02 · Lifestyle View",
  "03 · Texture Detail",
  "04 · Alternate Angle",
];

export default function ProductGallery({
  images,
  productName,
  categoryLabel,
  slug,
  statusLabel,
  packOrVariantNote,
}: {
  images: GalleryImage[];
  productName: string;
  categoryLabel: string;
  slug: string;
  statusLabel: string;
  packOrVariantNote?: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");
  const touchStartX = useRef<number | null>(null);

  const hasImages = images.length > 0;
  const activeImage = hasImages ? (images[activeIndex] ?? images[0]) : null;

  useEffect(() => {
    setActiveIndex(0);
    setZoomOpen(false);
    setIsHovering(false);
    setZoomOrigin("50% 50%");
  }, [slug]);

  useEffect(() => {
    if (!zoomOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setZoomOpen(false);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((prev) => (prev + 1) % images.length);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomOpen, images.length]);

  function goPrev() {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  }

  function goNext() {
    if (images.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % images.length);
  }

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    if (touchStartX.current === null || images.length <= 1) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(deltaX) < 42) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  }

  return (
    <div className={styles.gallery}>
      <div
        className={styles.thumbRail}
        role="tablist"
        aria-label={`${productName} gallery views`}
      >
        {hasImages
          ? images.map((img, idx) => (
              <button
                key={`${img.src}-${idx}`}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`View ${img.label} (${idx + 1} of ${images.length})`}
                className={`${styles.thumbBtn} ${
                  idx === activeIndex ? styles.thumbActive : ""
                }`}
                onClick={() => setActiveIndex(idx)}
                onMouseEnter={() => setActiveIndex(idx)}
              >
                <Image
                  src={img.src}
                  alt={`${productName} thumbnail ${idx + 1}`}
                  width={160}
                  height={160}
                  sizes="84px"
                  className={styles.thumbImg}
                />
              </button>
            ))
          : DEFAULT_PENDING_VIEWS.map((viewLabel, idx) => (
              <button
                key={viewLabel}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                className={`${styles.thumbSlot} ${
                  idx === activeIndex ? styles.thumbActive : ""
                }`}
                onClick={() => setActiveIndex(idx)}
              >
                {viewLabel}
              </button>
            ))}
      </div>

      <div
        className={styles.mainStage}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <span className={styles.statusSticker}>{statusLabel}</span>

        {activeImage ? (
          <>
            <button
              type="button"
              className={styles.mainTrigger}
              onClick={() => setZoomOpen(true)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => {
                setIsHovering(false);
                setZoomOrigin("50% 50%");
              }}
              onMouseMove={handleMouseMove}
              aria-label={`Open full-size view of ${productName} — ${activeImage.label}`}
            >
              <Image
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                width={1200}
                height={1200}
                priority
                sizes="(max-width: 900px) 96vw, 56vw"
                className={`${styles.mainImage} ${
                  isHovering ? styles.mainImageZoomed : ""
                }`}
                style={{ transformOrigin: zoomOrigin }}
              />
            </button>

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.navArrow} ${styles.navPrev}`}
                  onClick={goPrev}
                  aria-label="Previous product image"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className={`${styles.navArrow} ${styles.navNext}`}
                  onClick={goNext}
                  aria-label="Next product image"
                >
                  ›
                </button>
              </>
            )}

            <div className={styles.stageFooter}>
              <span className={styles.viewCaption}>
                {activeImage.label}
                {images.length > 1 && (
                  <span className={styles.viewCount}>
                    {" "}
                    · {activeIndex + 1}/{images.length}
                  </span>
                )}
              </span>
              <button
                type="button"
                className={styles.zoomBtn}
                onClick={() => setZoomOpen(true)}
                aria-label={`Zoom ${productName} image`}
              >
                Zoom ↗
              </button>
            </div>
          </>
        ) : (
          <div className={styles.pendingStage}>
            <span className={styles.pendingCategory}>{categoryLabel}</span>
            <strong className={styles.pendingTitle}>{productName}</strong>
            <span className={styles.pendingView}>
              {DEFAULT_PENDING_VIEWS[activeIndex] ?? DEFAULT_PENDING_VIEWS[0]}
            </span>
            {packOrVariantNote && (
              <span className={styles.pendingMeta}>{packOrVariantNote}</span>
            )}
            <small className={styles.pendingPath}>
              Product photography pending · public/assets/products/{slug}/
            </small>
          </div>
        )}
      </div>

      {zoomOpen && activeImage && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${productName} image lightbox`}
          onClick={() => setZoomOpen(false)}
        >
          <div
            className={styles.lightboxInner}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.lightboxHeader}>
              <span className={styles.lightboxTitle}>
                {productName} — {activeImage.label}
              </span>
              <button
                type="button"
                className={styles.lightboxClose}
                onClick={() => setZoomOpen(false)}
                aria-label="Close image zoom"
              >
                × Close
              </button>
            </div>

            <div className={styles.lightboxStage}>
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={1400}
                height={1400}
                sizes="92vw"
                className={styles.lightboxImg}
              />
            </div>

            {images.length > 1 && (
              <div className={styles.lightboxNav}>
                <button type="button" onClick={goPrev}>
                  ← Prev
                </button>
                <div className={styles.lightboxDots}>
                  {images.map((img, idx) => (
                    <button
                      key={`lb-${img.src}-${idx}`}
                      type="button"
                      className={`${styles.lightboxThumb} ${
                        idx === activeIndex ? styles.lightboxThumbActive : ""
                      }`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View image ${idx + 1}`}
                    >
                      <Image
                        src={img.src}
                        alt=""
                        width={72}
                        height={72}
                        sizes="48px"
                      />
                    </button>
                  ))}
                </div>
                <button type="button" onClick={goNext}>
                  Next →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
