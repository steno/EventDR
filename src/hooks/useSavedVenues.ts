"use client";

import { useCallback, useEffect, useState } from "react";
import { recordVenuePageSave } from "@/lib/venue-engagement-client";

const STORAGE_KEY = "eventdr-saved-venues";

export function useSavedVenues() {
  const [savedSlugs, setSavedSlugs] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setSavedSlugs(
            new Set(
              parsed.filter(
                (slug): slug is string =>
                  typeof slug === "string" && slug.length > 0,
              ),
            ),
          );
        }
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  const persist = useCallback((slugs: Set<string>) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...slugs]));
    setSavedSlugs(new Set(slugs));
  }, []);

  const isSaved = useCallback(
    (slug: string) => savedSlugs.has(slug),
    [savedSlugs],
  );

  const toggleSave = useCallback(
    (slug: string) => {
      if (!slug) return;
      const wasSaved = savedSlugs.has(slug);
      const next = new Set(savedSlugs);
      if (wasSaved) next.delete(slug);
      else next.add(slug);
      persist(next);
      recordVenuePageSave(slug, wasSaved ? "remove" : "add");
    },
    [savedSlugs, persist],
  );

  return {
    savedSlugs,
    isSaved,
    toggleSave,
    ready,
  };
}
