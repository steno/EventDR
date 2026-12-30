"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  ChevronDown,
  Layers,
  Lightbulb,
  LightbulbOff,
} from "lucide-react";
import { SearchBar } from "@/components/SearchBar";
import { CityLocationPicker } from "@/components/CityLocationPicker";
import { CruiseShipEntry } from "@/components/CruiseShipEntry";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTheme } from "@/hooks/useTheme";
import { trackEvent } from "@/lib/analytics";
import { getNavCategoryDefs } from "@/lib/categories";
import {
  categoryPath,
  sortCategoryIdsByEventCount,
} from "@/lib/event-navigation";
import { FILTER_TIME_RANGES, type FilterTimeRange } from "@/lib/filters";
import { signalNavPending } from "@/lib/nav-feedback";
import type { CityEventCounts, CitySlug } from "@/lib/cities";
import type { CruisePortSlug } from "@/lib/cruise";
import type { Event, EventCategory } from "@/lib/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

const BAR_TRIGGER_CLASS =
  "inline-flex h-11 max-w-[12.5rem] items-center gap-1.5 rounded-full px-2.5 text-left text-sm font-semibold text-neutral-800 touch-manipulation hover:bg-orange-100/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-neutral-100 dark:hover:bg-white/10";

interface HomeDiscoverBarProps {
  locale: Locale;
  dict: Dictionary;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  searchInputRef?: RefObject<HTMLInputElement | null>;
  timeRange: FilterTimeRange;
  onTimeRangeChange: (range: FilterTimeRange) => void;
  citySlug: CitySlug | null;
  onCitySelect: (slug: CitySlug | null) => void;
  cityCounts?: CityEventCounts | null;
  events?: Pick<Event, "category" | "categories">[];
  onCruiseSelect?: (port: CruisePortSlug) => void;
}

function placeMenu(
  list: HTMLDivElement,
  button: HTMLButtonElement,
) {
  const gutter = 16;
  const btn = button.getBoundingClientRect();
  const viewW = window.innerWidth;
  const width = Math.min(
    viewW - gutter * 2,
    Math.max(btn.width, viewW < 640 ? 224 : 240),
  );
  const maxLeft = viewW - gutter - width;
  const left = Math.min(Math.max(btn.left, gutter), Math.max(gutter, maxLeft));
  const top = btn.bottom + 8;
  const maxHeight = Math.max(160, window.innerHeight - top - gutter);
  list.style.position = "fixed";
  list.style.left = `${left}px`;
  list.style.right = "auto";
  list.style.top = `${top}px`;
  list.style.width = `${width}px`;
  list.style.maxHeight = `${maxHeight}px`;
  list.style.zIndex = "200";
}

function HomeBarMenu({
  label,
  ariaLabel,
  icon,
  children,
}: {
  label: string;
  ariaLabel: string;
  icon: ReactNode;
  children: (close: () => void) => ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      if (listRef.current?.contains(target)) return;
      setOpen(false);
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const list = listRef.current;
      const button = buttonRef.current;
      if (!list || !button) return;
      placeMenu(list, button);
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, label]);

  return (
    <div ref={rootRef} className="relative min-w-0 shrink">
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={`${ariaLabel}: ${label}`}
        onClick={() => setOpen((value) => !value)}
        className={BAR_TRIGGER_CLASS}
      >
        {icon}
        <span className="min-w-0 truncate">{label}</span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 opacity-70 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden
        />
      </button>
      {open
        ? createPortal(
            <div
              ref={listRef}
              className="overflow-y-auto rounded-xl bg-[#fff7f0] py-1 shadow-lg ring-1 ring-orange-200/70 dark:bg-[#1c1410] dark:ring-orange-400/25"
            >
              <ul id={listId} role="listbox" aria-label={ariaLabel}>
                {children(() => setOpen(false))}
              </ul>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}

export function HomeDiscoverBar({
  locale,
  dict,
  searchQuery,
  onSearchChange,
  searchInputRef,
  timeRange,
  onTimeRangeChange,
  citySlug,
  onCitySelect,
  cityCounts = null,
  events,
  onCruiseSelect,
}: HomeDiscoverBarProps) {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const dateLabel =
    timeRange === "all" ? dict.search.anyDate : dict.time[timeRange];
  const categories = useMemo(() => {
    const defs = new Map(getNavCategoryDefs().map((def) => [def.id, def]));
    const ids =
      events && events.length > 0
        ? sortCategoryIdsByEventCount(events)
        : getNavCategoryDefs().map((def) => def.id);
    return ids.flatMap((id) => {
      if (!defs.has(id)) return [];
      return [{ id, label: dict.categories[id] }];
    });
  }, [dict.categories, events]);

  function goToCategory(id: EventCategory) {
    const href = categoryPath(locale, id, citySlug);
    trackEvent("select_category", { category: id });
    signalNavPending("soft");
    router.push(href);
  }

  function runSearch() {
    const input = searchInputRef?.current;
    if (!input) return;
    // SearchBar keeps a local draft; blur flushes it and dismisses the keyboard.
    input.blur();
  }

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-orange-300/70 bg-gradient-to-br from-orange-50 via-[#fff7f0] to-rose-50/80 p-1.5 shadow-[0_16px_40px_-20px_rgba(244,63,94,0.28)] ring-1 ring-orange-200/40 dark:border-orange-500/35 dark:from-orange-950/55 dark:via-[#1c1410] dark:to-rose-950/40 dark:shadow-[0_20px_48px_-22px_rgba(0,0,0,0.75)] dark:ring-orange-400/15 sm:rounded-3xl">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-orange-400/40 via-rose-300/25 to-transparent blur-3xl dark:from-orange-400/30 dark:via-rose-400/15"
      />
      <div className="relative flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex min-w-0 items-center gap-2 sm:flex-[1.6]">
          <div className="flex min-w-0 flex-1 items-center gap-1">
            <SearchBar
              ref={searchInputRef}
              embedded
              value={searchQuery}
              onChange={onSearchChange}
              dict={dict}
              className="min-w-0 flex-1"
            />
            <button
              type="button"
              onClick={runSearch}
              className="inline-flex h-11 shrink-0 items-center rounded-full bg-gradient-to-r from-orange-500 via-rose-500 to-fuchsia-500 px-4 text-sm font-bold text-white touch-manipulation hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              {dict.search.open}
            </button>
          </div>
          <CruiseShipEntry
            variant="bar"
            dict={dict}
            locale={locale}
            onSelectPort={onCruiseSelect}
          />
        </div>
        <div className="hidden h-7 w-px bg-orange-200/80 sm:block dark:bg-orange-400/20" />
        <div className="flex min-w-0 flex-wrap items-center gap-0.5 sm:flex-nowrap">
          <CityLocationPicker
            variant="bar"
            locale={locale}
            dict={dict}
            currentSlug={citySlug}
            onSelect={onCitySelect}
            counts={cityCounts}
          />
          <HomeBarMenu
            label={dateLabel}
            ariaLabel={dict.submit.time}
            icon={
              <CalendarDays
                className="h-4 w-4 shrink-0 text-neutral-500"
                aria-hidden
              />
            }
          >
            {(close) =>
              FILTER_TIME_RANGES.map((range) => {
                const selected = range === timeRange;
                const optionLabel =
                  range === "all" ? dict.search.anyDate : dict.time[range];
                return (
                  <li key={range} role="presentation">
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => {
                        close();
                        if (range === timeRange) return;
                        trackEvent("select_time", { time_range: range });
                        onTimeRangeChange(range);
                      }}
                      className={`flex w-full items-center px-3 py-2 text-left text-sm ${
                        selected
                          ? "bg-blue-600 font-semibold text-white"
                          : "text-neutral-800 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-white/10"
                      }`}
                    >
                      {optionLabel}
                    </button>
                  </li>
                );
              })
            }
          </HomeBarMenu>
          <HomeBarMenu
            label={dict.browse.allCategories}
            ariaLabel={dict.browse.allCategories}
            icon={
              <Layers
                className="h-4 w-4 shrink-0 text-neutral-500"
                aria-hidden
              />
            }
          >
            {(close) =>
              categories.map((category) => (
                <li key={category.id} role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={false}
                    onClick={() => {
                      close();
                      goToCategory(category.id);
                    }}
                    className="flex w-full items-center px-3 py-2 text-left text-sm text-neutral-800 hover:bg-neutral-100 dark:text-neutral-100 dark:hover:bg-white/10"
                  >
                    {category.label}
                  </button>
                </li>
              ))
            }
          </HomeBarMenu>
        </div>
        <div className="hidden items-center gap-1.5 pl-1 lg:flex">
          <div className="h-7 w-px bg-orange-200/80 dark:bg-orange-400/20" />
          <LanguageSwitcher locale={locale} dict={dict} variant="expanded" />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? dict.theme.light : dict.theme.dark}
            title={isDark ? dict.theme.light : dict.theme.dark}
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-600 touch-manipulation hover:bg-orange-100/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:text-neutral-300 dark:hover:bg-white/10"
          >
            {isDark ? (
              <Lightbulb className="h-4 w-4" aria-hidden />
            ) : (
              <LightbulbOff className="h-4 w-4" aria-hidden />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
