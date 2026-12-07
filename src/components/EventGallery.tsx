"use client";

import { useEffect, useMemo, useState } from "react";

type Props = {
  cover?: string | null;
  images: string[];
  title: string;
};

export function EventGallery({ cover, images, title }: Props) {
  const gallery = useMemo(() => {
    const list = [cover, ...images].filter((src): src is string =>
      Boolean(src),
    );
    return Array.from(new Set(list));
  }, [cover, images]);

  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSrc = activeIndex === null ? null : gallery[activeIndex];

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
        return;
      }
      if (event.key === "ArrowRight") {
        setActiveIndex((index) =>
          index === null ? index : (index + 1) % gallery.length,
        );
        return;
      }
      if (event.key === "ArrowLeft") {
        setActiveIndex((index) =>
          index === null
            ? index
            : (index - 1 + gallery.length) % gallery.length,
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, gallery.length]);

  if (gallery.length === 0) return null;

  const thumbnails = images.length > 0 ? images : gallery.slice(cover ? 1 : 0);

  return (
    <>
      {thumbnails.length > 0 && (
        <div className="gallery">
          {thumbnails.map((src, index) => {
            const lightboxIndex = gallery.indexOf(src);
            return (
              <button
                key={src}
                type="button"
                className="gallery-item hero-anim"
                style={{ animationDelay: `${index * 80}ms` }}
                onClick={() => setActiveIndex(lightboxIndex)}
                aria-label={`Xem ảnh ${index + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" />
              </button>
            );
          })}
        </div>
      )}

      {cover ? (
        <button
          type="button"
          className="detail-hero-hit"
          aria-label="Xem ảnh cover toàn màn hình"
          onClick={() => setActiveIndex(gallery.indexOf(cover))}
        />
      ) : null}

      {activeSrc && activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh: ${title}`}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="lightbox-inner"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="lightbox-toolbar">
              <p>
                {activeIndex + 1} / {gallery.length}
              </p>
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setActiveIndex(null)}
                aria-label="Đóng"
              >
                ✕
              </button>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lightbox-image" src={activeSrc} alt={title} />

            {gallery.length > 1 && (
              <>
                <button
                  type="button"
                  className="lightbox-nav lightbox-prev"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + gallery.length) % gallery.length,
                    )
                  }
                  aria-label="Ảnh trước"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="lightbox-nav lightbox-next"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % gallery.length)
                  }
                  aria-label="Ảnh sau"
                >
                  ›
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
