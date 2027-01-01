"use client";

import { useCallback, useLayoutEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HolidayHoursSheet } from "@/components/HolidayHoursSheet";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import {
  CITY_PRIMING_CLOSED_EVENT,
  hasSeenHolidayHoursNotice,
  isHolidayHoursWindow,
  markHolidayHoursNoticeSeen,
  shouldDeferHolidayHoursSheet,
} from "@/lib/holiday-hours-notice";

interface HolidayHoursNoticeProps {
  locale: Locale;
  dict: Dictionary;
}

export function HolidayHoursNotice({ locale, dict }: HolidayHoursNoticeProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const tryOpen = useCallback(() => {
    if (!isHolidayHoursWindow()) {
      setOpen(false);
      return;
    }
    if (hasSeenHolidayHoursNotice()) {
      setOpen(false);
      return;
    }
    const search = typeof window !== "undefined" ? window.location.search : "";
    if (shouldDeferHolidayHoursSheet(pathname ?? "", locale, search)) {
      setOpen(false);
      return;
    }
    setOpen(true);
  }, [locale, pathname]);

  useLayoutEffect(() => {
    tryOpen();
    window.addEventListener(CITY_PRIMING_CLOSED_EVENT, tryOpen);
    return () =>
      window.removeEventListener(CITY_PRIMING_CLOSED_EVENT, tryOpen);
  }, [tryOpen]);

  const close = useCallback(() => {
    markHolidayHoursNoticeSeen();
    setOpen(false);
  }, []);

  return <HolidayHoursSheet open={open} onClose={close} dict={dict} />;
}
