const STORAGE_KEY = "enfarm-timeline-scroll";

type ScrollMemory = {
  y: number;
  eventId: string | null;
};

export function rememberTimelineScroll(eventId?: string) {
  if (typeof window === "undefined") return;

  const payload: ScrollMemory = {
    y: window.scrollY,
    eventId: eventId ?? null,
  };

  sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function peekTimelineScroll(): ScrollMemory | null {
  if (typeof window === "undefined") return null;

  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as ScrollMemory;
  } catch {
    return null;
  }
}

export function consumeTimelineScroll(): ScrollMemory | null {
  const value = peekTimelineScroll();
  if (typeof window !== "undefined") {
    sessionStorage.removeItem(STORAGE_KEY);
  }
  return value;
}
