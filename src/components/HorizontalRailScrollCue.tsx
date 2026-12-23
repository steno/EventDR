"use client";

import { ChevronRight } from "lucide-react";
import { HorizontalScrollEdgeFades } from "@/components/HorizontalScrollEdgeFades";

interface HorizontalRailScrollCueProps {
  canScrollRight: boolean;
  onNext: () => void;
  /** Accessible name for the mobile next control. */
  nextLabel: string;
  tone?: "page" | "bar";
}

/**
 * Trailing fade plus a phone-sized next control. The chevron sits on the
 * peek so event cards stay tappable; `sm+` keeps fade / header arrows only.
 */
export function HorizontalRailScrollCue({
  canScrollRight,
  onNext,
  nextLabel,
  tone = "page",
}: HorizontalRailScrollCueProps) {
  if (!canScrollRight) return null;

  return (
    <>
      <HorizontalScrollEdgeFades canScrollRight={canScrollRight} tone={tone} />
      <button
        type="button"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onNext();
        }}
        aria-label={nextLabel}
        className="absolute right-1 top-1/2 z-[12] flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/92 text-orange-600 shadow-[0_10px_28px_-10px_rgba(15,23,42,0.55)] ring-1 ring-black/10 backdrop-blur-md transition-[transform,background-color,color] duration-200 touch-manipulation [-webkit-tap-highlight-color:transparent] active:scale-[0.96] hover:bg-orange-50 dark:bg-neutral-950/90 dark:text-orange-400 dark:ring-white/15 dark:hover:bg-orange-950/70 sm:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
      >
        <ChevronRight
          className="animate-rail-cue-nudge h-5 w-5"
          strokeWidth={2.4}
          aria-hidden
        />
      </button>
    </>
  );
}
