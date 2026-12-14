"use client";

import { useEffect, useRef, useState } from "react";
import { Forward, Heart } from "lucide-react";
import type { Venue } from "@/lib/types";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import { detailActionPanelClass } from "@/components/ActionSheet";
import { VenueShareMenu } from "@/components/VenueShareMenu";
import { useSavedVenues } from "@/hooks/useSavedVenues";
import { trackEvent } from "@/lib/analytics";
import { STICKY_BOTTOM_CHROME_SURFACE_CLASS } from "@/lib/page-shell";

interface VenueDetailActionsProps {
  venue: Venue;
  locale: Locale;
  dict: Dictionary;
}

const iconActionClass =
  "flex min-h-14 w-full flex-col items-center justify-center gap-1.5 rounded-2xl px-1.5 py-3 touch-manipulation transition-colors active:scale-[0.98]";
const iconActionIdleClass =
  "bg-neutral-100 text-neutral-800 ring-1 ring-neutral-200/80 hover:bg-neutral-200/90 hover:text-neutral-950 dark:bg-neutral-800 dark:text-neutral-50 dark:ring-white/10 dark:hover:bg-neutral-700 dark:hover:text-white";
const iconActionActiveClass =
  "bg-gradient-to-br from-orange-500 to-rose-600 text-white ring-1 ring-orange-400/40";

export function VenueDetailActions({
  venue,
  locale,
  dict,
}: VenueDetailActionsProps) {
  const { isSaved, toggleSave } = useSavedVenues();
  const saved = isSaved(venue.slug);
  const [shareOpen, setShareOpen] = useState(false);
  const [actionMsg, setActionMsg] = useState<string | null>(null);
  const feedbackTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimer.current != null) {
        window.clearTimeout(feedbackTimer.current);
      }
    };
  }, []);

  function handleShareFeedback(message: string, durationMs = 5000) {
    setActionMsg(message);
    if (feedbackTimer.current != null) {
      window.clearTimeout(feedbackTimer.current);
    }
    feedbackTimer.current = window.setTimeout(() => {
      setActionMsg(null);
      feedbackTimer.current = null;
    }, durationMs);
  }

  function handleSave() {
    const nextSaved = !saved;
    toggleSave(venue.slug);
    trackEvent(nextSaved ? "save_venue" : "unsave_venue", {
      venue_slug: venue.slug,
    });
    setShareOpen(false);
  }

  const shareFeedbackActive = Boolean(actionMsg);

  return (
    <div
      className={`sticky bottom-0 z-30 isolate -mx-0 mt-6 px-0 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:-mx-5 lg:px-5 print:static ${STICKY_BOTTOM_CHROME_SURFACE_CLASS}`}
    >
      {actionMsg ? (
        <p
          className="relative z-0 mb-2 text-center text-xs font-semibold text-orange-600 dark:text-orange-400"
          role="status"
          aria-live="polite"
        >
          {actionMsg}
        </p>
      ) : null}
      {shareOpen ? (
        <div className={detailActionPanelClass}>
          <VenueShareMenu
            venue={venue}
            locale={locale}
            dict={dict}
            onClose={() => setShareOpen(false)}
            onFeedback={handleShareFeedback}
          />
        </div>
      ) : null}
      <div className="relative z-10 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => setShareOpen((open) => !open)}
          className={`${iconActionClass} ${
            shareOpen || shareFeedbackActive
              ? iconActionActiveClass
              : iconActionIdleClass
          }`}
          aria-label={shareFeedbackActive ? actionMsg! : dict.detail.share}
          title={shareFeedbackActive ? actionMsg! : dict.detail.share}
          aria-expanded={shareOpen}
          aria-pressed={shareOpen}
        >
          <Forward className="h-6 w-6" strokeWidth={2.25} aria-hidden />
          <span className="max-w-full truncate text-sm font-bold leading-none tracking-tight">
            {dict.detail.actionShare}
          </span>
        </button>
        <button
          type="button"
          onClick={handleSave}
          className={`${iconActionClass} ${
            saved ? iconActionActiveClass : iconActionIdleClass
          }`}
          aria-label={saved ? dict.detail.saved : dict.detail.save}
          title={saved ? dict.detail.saved : dict.detail.save}
          aria-pressed={saved}
        >
          <Heart
            className={`h-6 w-6 ${saved ? "fill-current" : ""}`}
            strokeWidth={2.25}
            aria-hidden
          />
          <span className="max-w-full truncate text-sm font-bold leading-none tracking-tight">
            {saved ? dict.detail.saved : dict.detail.actionSave}
          </span>
        </button>
      </div>
    </div>
  );
}
