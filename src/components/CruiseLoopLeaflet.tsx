"use client";

import { useEffect, useState, type ComponentType } from "react";
import { MapPin } from "lucide-react";
import type { LoopMapStop } from "@/lib/cruise";
import type { LatLngTuple } from "@/lib/routing";
import type { CruisePinCopy } from "@/components/CruiseLoopMap";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export function CruiseLoopLeaflet({
  stops,
  route,
  pinCopy,
  locale,
  dict,
}: {
  stops: LoopMapStop[];
  route: LatLngTuple[] | null;
  pinCopy: CruisePinCopy;
  locale: Locale;
  dict: Dictionary;
}) {
  const [MapEl, setMapEl] = useState<ComponentType<{
    stops: LoopMapStop[];
    route?: LatLngTuple[] | null;
    interactive?: boolean;
    pinCopy: CruisePinCopy;
    locale: Locale;
    dict: Dictionary;
  }> | null>(null);

  useEffect(() => {
    let cancelled = false;
    void import("@/components/CruiseLoopMap").then((mod) => {
      if (!cancelled) setMapEl(() => mod.CruiseLoopMap);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!MapEl) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-neutral-200 dark:bg-neutral-800">
        <MapPin className="h-8 w-8 animate-pulse text-neutral-400" aria-hidden />
      </div>
    );
  }

  return (
    <MapEl
      stops={stops}
      route={route}
      interactive
      pinCopy={pinCopy}
      locale={locale}
      dict={dict}
    />
  );
}
