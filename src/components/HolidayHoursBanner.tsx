"use client";

import { useEffect, useState } from "react";
import { Phone, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  HOLIDAY_HOURS_BANNER_DISMISSED_EVENT,
  HOLIDAY_HOURS_SEEN_EVENT,
  hasDismissedHolidayHoursBanner,
  hasSeenHolidayHoursNotice,
  isHolidayHoursWindow,
  markHolidayHoursBannerDismissed,
} from "@/lib/holiday-hours-notice";

interface HolidayHoursBannerProps {
  dict: Dictionary;
}

export function HolidayHoursBanner({ dict }: HolidayHoursBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function sync() {
      setVisible(
        isHolidayHoursWindow() &&
          hasSeenHolidayHoursNotice() &&
          !hasDismissedHolidayHoursBanner(),
      );
    }
    sync();
    window.addEventListener(HOLIDAY_HOURS_SEEN_EVENT, sync);
    window.addEventListener(HOLIDAY_HOURS_BANNER_DISMISSED_EVENT, sync);
    return () => {
      window.removeEventListener(HOLIDAY_HOURS_SEEN_EVENT, sync);
      window.removeEventListener(HOLIDAY_HOURS_BANNER_DISMISSED_EVENT, sync);
    };
  }, []);

  if (!visible) return null;

  function dismiss() {
    markHolidayHoursBannerDismissed();
    setVisible(false);
  }

  return (
    <div
      role="status"
      className="mt-3 mb-3 flex items-center gap-2.5 rounded-2xl border border-orange-200/80 bg-orange-50/90 px-3.5 py-3 text-orange-950 print:hidden dark:border-orange-500/30 dark:bg-orange-500/15 dark:text-orange-50"
    >
      <Phone
        className="h-4 w-4 shrink-0 text-orange-600 dark:text-orange-300"
        aria-hidden
      />
      <p className="min-w-0 flex-1 text-sm font-medium leading-snug">
        {dict.holidayHours.banner}
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label={dict.detail.close}
        className="-mr-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-orange-800/70 transition-colors hover:bg-orange-100 hover:text-orange-950 dark:text-orange-100/70 dark:hover:bg-orange-500/20 dark:hover:text-orange-50"
      >
        <X className="h-4 w-4" aria-hidden />
      </button>
    </div>
  );
}
