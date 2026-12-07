"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { useTimelineFilter } from "@/components/TimelineFilterContext";

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const [filterOpen, setFilterOpen] = useState(false);
  const {
    query,
    year,
    location,
    years,
    locations,
    setQuery,
    setYear,
    setLocation,
    clearFilters,
  } = useTimelineFilter();

  const activeFilterCount =
    (year !== "all" ? 1 : 0) + (location !== "all" ? 1 : 0);

  function ensureHomeTimeline() {
    if (pathname !== "/") {
      router.push("/#timeline");
    }
  }

  return (
    <header className="site-header">
      <Link href="/" className="brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="brand-logo"
          src="/brand/logo-single-green.svg"
          alt="Enfarm"
          width={32}
          height={32}
        />
        <span className="brand-text">Enfarm Events</span>
      </Link>

      <div className="header-tools">
        <label className="search-field header-search">
          <span className="sr-only">Tìm sự kiện</span>
          <svg
            className="search-icon"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M20 20l-3.5-3.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              ensureHomeTimeline();
            }}
            onFocus={ensureHomeTimeline}
            placeholder="Tìm sự kiện..."
          />
        </label>

        <div className="filter-wrap">
          <button
            type="button"
            className={`filter-btn ${filterOpen || activeFilterCount ? "is-active" : ""}`}
            aria-expanded={filterOpen}
            aria-controls="header-filters"
            onClick={() => {
              ensureHomeTimeline();
              setFilterOpen((open) => !open);
            }}
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 6h16M7 12h10M10 18h4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span className="filter-label">Lọc</span>
            {activeFilterCount > 0 && (
              <em className="filter-count">{activeFilterCount}</em>
            )}
          </button>

          {filterOpen && (
            <div id="header-filters" className="filter-panel">
              <label>
                <span>Năm</span>
                <select
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value);
                    ensureHomeTimeline();
                  }}
                >
                  <option value="all">Tất cả năm</option>
                  {years.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                <span>Địa điểm</span>
                <select
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    ensureHomeTimeline();
                  }}
                >
                  <option value="all">Tất cả địa điểm</option>
                  {locations.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>

              <div className="filter-actions">
                <button
                  type="button"
                  className="text-btn"
                  onClick={clearFilters}
                >
                  Xóa lọc
                </button>
                <button
                  type="button"
                  className="primary-btn filter-apply"
                  onClick={() => setFilterOpen(false)}
                >
                  Xong
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <nav className="site-nav">
        <Link href="/new" className="nav-cta">
          Thêm sự kiện
        </Link>
      </nav>
    </header>
  );
}
