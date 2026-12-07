"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, type CSSProperties } from "react";
import type { EventItem } from "@/lib/types";
import {
  formatEventDate,
  formatTimelineDay,
  formatTimelineMonth,
  getEventYear,
} from "@/lib/format";
import {
  consumeTimelineScroll,
  peekTimelineScroll,
  rememberTimelineScroll,
} from "@/lib/scroll-memory";

type Props = {
  events: EventItem[];
  emptyTitle?: string;
  emptyDescription?: string;
  showCreateCta?: boolean;
};

export function EventTimeline({
  events,
  emptyTitle = "Chưa có sự kiện nào",
  emptyDescription = "Hãy thêm chuyến công tác hoặc hoạt động đầu tiên của team.",
  showCreateCta = true,
}: Props) {
  const rootRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(() => {
    const map = new Map<string, EventItem[]>();
    for (const event of events) {
      const year = getEventYear(event.event_date, event.created_at);
      const list = map.get(year) ?? [];
      list.push(event);
      map.set(year, list);
    }
    return Array.from(map.entries());
  }, [events]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const saved = peekTimelineScroll();
    const shouldRestore = Boolean(saved);

    if (shouldRestore) {
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((item) => {
        item.classList.add("is-visible");
      });

      const memory = consumeTimelineScroll();
      const html = document.documentElement;
      const previousBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = "auto";

      const restore = () => {
        if (memory?.eventId) {
          const target = document.getElementById(`event-${memory.eventId}`);
          if (target) {
            const top =
              target.getBoundingClientRect().top + window.scrollY - 120;
            window.scrollTo(0, Math.max(0, top));
            html.style.scrollBehavior = previousBehavior;
            return;
          }
        }

        window.scrollTo(0, memory?.y ?? 0);
        html.style.scrollBehavior = previousBehavior;
      };

      requestAnimationFrame(() => requestAnimationFrame(restore));
      return;
    }

    const items = root.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [events]);

  if (events.length === 0) {
    return (
      <div className="empty-state reveal is-visible">
        <h2>{emptyTitle}</h2>
        <p>{emptyDescription}</p>
        {showCreateCta && (
          <Link href="/new" className="primary-btn">
            Thêm sự kiện
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="timeline" ref={rootRef}>
      <div className="timeline-rail" aria-hidden />

      {groups.map(([year, yearEvents]) => (
        <section key={year} className="timeline-year-block">
          <div className="timeline-year" data-reveal>
            <span>{year}</span>
          </div>

          <ol className="timeline-items">
            {yearEvents.map((event, index) => {
              const side = index % 2 === 0 ? "left" : "right";
              const cover = event.thumbnail || event.images[0];

              return (
                <li
                  key={event.id}
                  id={`event-${event.id}`}
                  className={`timeline-item side-${side}`}
                  data-reveal
                  style={
                    {
                      "--reveal-delay": `${(index % 3) * 45}ms`,
                    } as CSSProperties
                  }
                >
                  <div className="timeline-marker" aria-hidden>
                    <span className="timeline-pulse" />
                  </div>

                  <div className="timeline-date">
                    <strong>{formatTimelineDay(event.event_date)}</strong>
                    <span>{formatTimelineMonth(event.event_date)}</span>
                  </div>

                  <Link
                    href={`/events/${event.id}`}
                    className="timeline-card"
                    scroll={false}
                    onClick={() => rememberTimelineScroll(event.id)}
                  >
                    <div className="timeline-thumb">
                      {cover ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={cover} alt="" />
                      ) : (
                        <div className="thumb-fallback" aria-hidden />
                      )}
                    </div>
                    <div className="timeline-copy">
                      <p className="event-meta">
                        {formatEventDate(event.event_date) || "Chưa có ngày"}
                        {event.location ? ` · ${event.location}` : ""}
                      </p>
                      <h3>{event.title}</h3>
                      {event.description && (
                        <p className="event-excerpt">
                          {event.description.length > 120
                            ? `${event.description.slice(0, 120)}…`
                            : event.description}
                        </p>
                      )}
                      <span className="timeline-cta">Xem chi tiết →</span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </div>
  );
}
