"use client";

import type { ReactNode } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { IntentLink } from "@/components/IntentLink";
import { PillScrollRail } from "@/components/PillScrollRail";
import { trackEvent } from "@/lib/analytics";
import { getNavCategoryDefs } from "@/lib/categories";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import type { CitySlug } from "@/lib/cities";
import type { Event } from "@/lib/types";
import {
  CATEGORY_PILL_BASE,
  CATEGORY_PILL_DIMMED,
  CATEGORY_PILL_IDLE,
  CATEGORY_PILL_PENDING,
} from "@/components/category-scroller-styles";
import {
  allEventsPath,
  categoryPath,
  sortCategoryIdsByEventCount,
} from "@/lib/event-navigation";

const CARD_BASE = `
  flex h-[7.25rem] w-[5.75rem] shrink-0 flex-col items-center justify-center gap-1.5
  rounded-2xl px-1.5 py-2.5 text-center
  bg-neutral-100 ring-1 ring-orange-500/40
  hover:bg-neutral-200/90 hover:ring-orange-500/55
  dark:bg-neutral-900 dark:ring-orange-400/30
  dark:hover:bg-neutral-800 dark:hover:ring-orange-400/50
  transition-[transform,opacity,background-color,box-shadow] duration-150
  active:scale-[0.97] touch-manipulation
  outline-none focus-visible:outline focus-visible:outline-2
  focus-visible:outline-offset-2 focus-visible:outline-orange-500
  [-webkit-tap-highlight-color:transparent]
`;

const CARD_LABEL =
  "flex min-h-[2.25rem] items-center justify-center text-xs font-semibold leading-tight text-neutral-800 dark:text-neutral-100";

const CARD_EMOJI =
  "text-4xl leading-none select-none";

interface CategoryGridProps {
  locale: Locale;
  dict: Dictionary;
  /** When set, category links stay scoped to this city. */
  citySlug?: CitySlug | null;
  /** When set, pills are ordered by how many of these events match each category. */
  events?: Pick<Event, "category" | "categories">[];
  /** Fires when the user commits to a category (before navigation). */
  onCategorySelect?: () => void;
  /** Control to the left of the section title (e.g. desktop area select). */
  headerStart?: ReactNode;
  /** Control beside the section title (e.g. cruise ship pill). */
  headerAction?: ReactNode;
  /** Home uses icon cards; browse directory keeps text pills. */
  variant?: "pills" | "cards";
}

function cardTone(pending: boolean, dimmed: boolean) {
  return `${pending ? ` ${CATEGORY_PILL_PENDING}` : ""}${
    dimmed ? ` ${CATEGORY_PILL_DIMMED}` : ""
  }`;
}

export function CategoryGrid({
  locale,
  dict,
  citySlug = null,
  events,
  onCategorySelect,
  headerStart,
  headerAction,
  variant = "pills",
}: CategoryGridProps) {
  const router = useRouter();
  const scrollRef = useRef<HTMLDivElement>(null);
  const defsById = useMemo(
    () => new Map(getNavCategoryDefs().map((def) => [def.id, def])),
    [],
  );
  const orderedIds = useMemo(
    () =>
      events && events.length > 0
        ? sortCategoryIdsByEventCount(events)
        : getNavCategoryDefs().map((def) => def.id),
    [events],
  );
  const categories = orderedIds.flatMap((id) => {
    const def = defsById.get(id);
    if (!def) return [];
    return [{ ...def, label: dict.categories[def.id] }];
  });
  const allEventsHref = allEventsPath(locale, citySlug);
  const allEventsLabel = dict.browse.allEvents;
  const label = dict.cities.browseTopCategories;

  const categoryHrefs = useMemo(
    () => orderedIds.map((id) => categoryPath(locale, id, citySlug)),
    [orderedIds, citySlug, locale],
  );
  const venuesHref = `/${locale}/venues`;
  // All Events + categories + Venues
  const pillCount = categories.length + 2;
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const cards = variant === "cards";

  // Mobile has no hover — warm visible category routes after first paint so
  // the first tap overlaps with an in-flight RSC fetch.
  useEffect(() => {
    const hrefs = [
      allEventsHref.split("?")[0]!,
      venuesHref,
      ...categoryHrefs,
    ];
    const idle =
      typeof window !== "undefined" && "requestIdleCallback" in window
        ? window.requestIdleCallback.bind(window)
        : (cb: () => void) => window.setTimeout(cb, 200);
    const cancel =
      typeof window !== "undefined" && "cancelIdleCallback" in window
        ? window.cancelIdleCallback.bind(window)
        : (handle: number) => window.clearTimeout(handle);

    const id = idle(() => {
      for (const href of hrefs.slice(0, 8)) {
        void router.prefetch(href);
      }
    }) as number;
    return () => cancel(id);
  }, [allEventsHref, categoryHrefs, venuesHref, router]);

  function pillClass(href: string) {
    const pending = pendingHref === href;
    const dimmed = pendingHref != null && pendingHref !== href;
    return `${CATEGORY_PILL_BASE} ${CATEGORY_PILL_IDLE}${
      pending ? ` ${CATEGORY_PILL_PENDING}` : ""
    }${dimmed ? ` ${CATEGORY_PILL_DIMMED}` : ""}`;
  }

  return (
    <section aria-label={label}>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-2">
        {headerStart ? (
          <div className="shrink-0">{headerStart}</div>
        ) : null}
        <p className="mr-auto min-w-0 text-base font-semibold text-neutral-700 dark:text-neutral-300">
          {label}
        </p>
        {headerAction ? <div className="contents">{headerAction}</div> : null}
      </div>
      <PillScrollRail
        scrollRef={scrollRef}
        itemCount={pillCount}
        scrollMoreLabel={dict.browse.scrollHint}
        className="mt-1"
      >
        <IntentLink
          href={allEventsHref}
          onClick={() => {
            trackEvent("select_category", { category: "all" });
            setPendingHref(allEventsHref);
            onCategorySelect?.();
          }}
          aria-busy={pendingHref === allEventsHref || undefined}
          className={
            cards
              ? `${CARD_BASE}${cardTone(
                  pendingHref === allEventsHref,
                  pendingHref != null && pendingHref !== allEventsHref,
                )}`
              : pillClass(allEventsHref)
          }
          aria-label={allEventsLabel}
        >
          {cards ? (
            <>
              <span className={CARD_EMOJI} aria-hidden>
                📅
              </span>
              <span className={CARD_LABEL}>
                <span className="line-clamp-2">{allEventsLabel}</span>
              </span>
            </>
          ) : (
            allEventsLabel
          )}
        </IntentLink>
        {categories.map((cat) => {
          const href = categoryPath(locale, cat.id, citySlug);
          const pending = pendingHref === href;
          const dimmed = pendingHref != null && pendingHref !== href;
          return (
            <IntentLink
              key={cat.id}
              href={href}
              onClick={() => {
                trackEvent("select_category", { category: cat.id });
                setPendingHref(href);
                onCategorySelect?.();
              }}
              aria-busy={pending || undefined}
              className={
                cards
                  ? `${CARD_BASE}${cardTone(pending, dimmed)}`
                  : pillClass(href)
              }
              aria-label={cat.label}
            >
              {cards ? (
                <>
                  <span className={CARD_EMOJI} aria-hidden>
                    {cat.emoji}
                  </span>
                  <span className={CARD_LABEL}>
                    <span className="line-clamp-2">{cat.label}</span>
                  </span>
                </>
              ) : (
                cat.label
              )}
            </IntentLink>
          );
        })}
        <IntentLink
          href={venuesHref}
          onClick={() => {
            trackEvent("select_category", { category: "venues" });
            setPendingHref(venuesHref);
            onCategorySelect?.();
          }}
          aria-busy={pendingHref === venuesHref || undefined}
          className={
            cards
              ? `${CARD_BASE}${cardTone(
                  pendingHref === venuesHref,
                  pendingHref != null && pendingHref !== venuesHref,
                )}`
              : pillClass(venuesHref)
          }
          aria-label={dict.venues.directory.title}
        >
          {cards ? (
            <>
              <span className={CARD_EMOJI} aria-hidden>
                📍
              </span>
              <span className={CARD_LABEL}>
                <span className="line-clamp-2">{dict.venues.directory.title}</span>
              </span>
            </>
          ) : (
            dict.venues.directory.title
          )}
        </IntentLink>
      </PillScrollRail>
    </section>
  );
}
