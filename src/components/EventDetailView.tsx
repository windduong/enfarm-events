"use client";

import { useEffect, useMemo, useState } from "react";
import { BackToTimeline } from "@/components/BackToTimeline";
import { formatEventDate } from "@/lib/format";
import type { EventItem } from "@/lib/types";

type Props = {
  event: EventItem;
  cover: string | null;
};

export function EventDetailView({ event, cover }: Props) {
  const gallery = useMemo(() => {
    const list = [cover, ...event.images].filter((src): src is string =>
      Boolean(src),
    );
    return Array.from(new Set(list));
  }, [cover, event.images]);

  const thumbnails = event.images.length > 0 ? event.images : gallery.slice(1);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const activeSrc = activeIndex === null ? null : gallery[activeIndex];

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [event.id]);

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

  return (
    <main>
      <section className="detail-hero">
        {cover ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={cover} alt="" />
            <button
              type="button"
              className="detail-hero-hit"
              aria-label="Xem ảnh cover toàn màn hình"
              onClick={() => setActiveIndex(gallery.indexOf(cover))}
            />
          </>
        ) : null}
        <div className="detail-hero-content">
          <BackToTimeline />
          <h1>{event.title}</h1>
        </div>
      </section>

      <section className="detail-body">
        <p className="detail-meta">
          {formatEventDate(event.event_date) || "Chưa có ngày"}
          {event.location ? ` · ${event.location}` : ""}
        </p>
        <p className="detail-description">
          {event.description || "Chưa có mô tả."}
        </p>

        {thumbnails.length > 0 && (
          <div className="gallery">
            {thumbnails.map((src, index) => (
              <button
                key={src}
                type="button"
                className="gallery-item hero-anim"
                style={{ animationDelay: `${index * 80}ms` }}
                onClick={() => setActiveIndex(gallery.indexOf(src))}
                aria-label={`Xem ảnh ${index + 1}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" />
              </button>
            ))}
          </div>
        )}
      </section>

      {activeSrc && activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Xem ảnh: ${event.title}`}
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
            <img className="lightbox-image" src={activeSrc} alt={event.title} />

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
    </main>
  );
}
