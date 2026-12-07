"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

type TimelineFilterContextValue = {
  query: string;
  year: string;
  location: string;
  years: string[];
  locations: string[];
  setQuery: (value: string) => void;
  setYear: (value: string) => void;
  setLocation: (value: string) => void;
  setFilterMeta: (meta: { years: string[]; locations: string[] }) => void;
  clearFilters: () => void;
};

const TimelineFilterContext = createContext<TimelineFilterContextValue | null>(
  null,
);

export function TimelineFilterProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("all");
  const [location, setLocation] = useState("all");
  const [years, setYears] = useState<string[]>([]);
  const [locations, setLocations] = useState<string[]>([]);

  const setFilterMeta = useCallback(
    (meta: { years: string[]; locations: string[] }) => {
      setYears(meta.years);
      setLocations(meta.locations);
    },
    [],
  );

  const clearFilters = useCallback(() => {
    setYear("all");
    setLocation("all");
  }, []);

  const value = useMemo<TimelineFilterContextValue>(
    () => ({
      query,
      year,
      location,
      years,
      locations,
      setQuery,
      setYear,
      setLocation,
      setFilterMeta,
      clearFilters,
    }),
    [query, year, location, years, locations, setFilterMeta, clearFilters],
  );

  return (
    <TimelineFilterContext.Provider value={value}>
      {children}
    </TimelineFilterContext.Provider>
  );
}

export function useTimelineFilter() {
  const ctx = useContext(TimelineFilterContext);
  if (!ctx) {
    throw new Error(
      "useTimelineFilter must be used within TimelineFilterProvider",
    );
  }
  return ctx;
}
