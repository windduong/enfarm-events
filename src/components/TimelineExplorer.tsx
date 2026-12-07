"use client";

import { useEffect, useMemo } from "react";
import type { EventItem } from "@/lib/types";
import { getEventYear } from "@/lib/format";
import { EventTimeline } from "@/components/EventTimeline";
import { useTimelineFilter } from "@/components/TimelineFilterContext";

type Props = { events: EventItem[] };

export function TimelineExplorer({ events }: Props) {
  const { query, year, location, setFilterMeta } = useTimelineFilter();

  const years = useMemo(() => {
    const set = new Set(
      events.map((event) => getEventYear(event.event_date, event.created_at)),
    );
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [events]);

  const locations = useMemo(() => {
    const set = new Set(
      events
        .map((event) => event.location?.trim())
        .filter((value): value is string => Boolean(value)),
    );
    return Array.from(set).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  }, [events]);

  useEffect(() => {
    setFilterMeta({ years, locations });
  }, [years, locations, setFilterMeta]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((event) => {
      const eventYear = getEventYear(event.event_date, event.created_at);
      if (year !== "all" && eventYear !== year) return false;
      if (location !== "all" && event.location !== location) return false;
      if (!q) return true;
      const haystack = [event.title, event.description, event.location ?? ""]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [events, query, year, location]);

  return (
    <div className="timeline-explorer">
      <div className="section-head">
        <h2>Timeline sự kiện</h2>
      </div>

      <EventTimeline
        events={filtered}
        emptyTitle="Không tìm thấy sự kiện"
        emptyDescription="Thử đổi từ khóa hoặc bỏ bớt bộ lọc."
        showCreateCta={false}
      />
    </div>
  );
}
