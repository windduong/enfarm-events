const WEEKDAYS = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
const MONTHS_LONG = [
  "tháng 1",
  "tháng 2",
  "tháng 3",
  "tháng 4",
  "tháng 5",
  "tháng 6",
  "tháng 7",
  "tháng 8",
  "tháng 9",
  "tháng 10",
  "tháng 11",
  "tháng 12",
];
const MONTHS_SHORT = [
  "Th1",
  "Th2",
  "Th3",
  "Th4",
  "Th5",
  "Th6",
  "Th7",
  "Th8",
  "Th9",
  "Th10",
  "Th11",
  "Th12",
];

type DateParts = { year: number; month: number; day: number };

function parseDateParts(value: string): DateParts | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(value);
  if (iso) {
    return {
      year: Number(iso[1]),
      month: Number(iso[2]),
      day: Number(iso[3]),
    };
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return {
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
  };
}

function weekdayIndex(parts: DateParts): number {
  // Zeller-like via UTC date to keep SSR/client identical
  return new Date(Date.UTC(parts.year, parts.month - 1, parts.day)).getUTCDay();
}

export function formatEventDate(value: string | null): string {
  if (!value) return "";
  const parts = parseDateParts(value);
  if (!parts) return value;

  return `${WEEKDAYS[weekdayIndex(parts)]}, ${parts.day} ${MONTHS_LONG[parts.month - 1]}, ${parts.year}`;
}

export function formatTimelineDay(value: string | null): string {
  if (!value) return "—";
  const parts = parseDateParts(value);
  if (!parts) return "—";
  return String(parts.day).padStart(2, "0");
}

export function formatTimelineMonth(value: string | null): string {
  if (!value) return "N/A";
  const parts = parseDateParts(value);
  if (!parts) return "N/A";
  return MONTHS_SHORT[parts.month - 1];
}

export function getEventYear(
  eventDate: string | null,
  createdAt: string,
): string {
  const raw = eventDate || createdAt;
  const parts = parseDateParts(raw);
  if (!parts) return "Khác";
  return String(parts.year);
}
