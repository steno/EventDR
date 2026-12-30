"use client";

import { useEffect, useId, useState } from "react";
import { createPortal } from "react-dom";
import { Anchor, X } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";
import {
  cruisePath,
  cruisePortsWithShipsToday,
  defaultCruisePortToday,
  typicalCruiseCallsForPort,
  type CruisePortSlug,
} from "@/lib/cruise";
import { signalNavPending } from "@/lib/nav-feedback";

interface CruiseShipEntryProps {
  dict: Dictionary;
  locale: Locale;
  /** Soft-enter shore day; omit to navigate with a normal link. */
  onSelectPort?: (port: CruisePortSlug) => void;
  /**
   * `inline` / `hero` — compact control beside the home area picker.
   * `bar` — labeled pill inside the home discover bar.
   * `sheet` — first-visit city picker.
   * `icon` — compact anchor control (map header).
   */
  variant?: "inline" | "sheet" | "hero" | "icon" | "bar";
}

export function CruisePortChooser({
  dict,
  locale,
  open,
  onClose,
  onSelectPort,
}: {
  dict: Dictionary;
  locale: Locale;
  open: boolean;
  onClose: () => void;
  onSelectPort?: (port: CruisePortSlug) => void;
}) {
  const titleId = useId();
  const copy = dict.cruise;
  const ports = cruisePortsWithShipsToday();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-black/45 p-3 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label={dict.detail.close}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative w-full max-w-md rounded-3xl bg-white p-4 shadow-xl dark:bg-neutral-900"
      >
        <div className="mb-3 flex items-start gap-3">
          <h2
            id={titleId}
            className="min-w-0 flex-1 text-lg font-extrabold text-neutral-950 dark:text-neutral-50"
          >
            {copy.choosePort}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={dict.detail.close}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-neutral-500 ring-1 ring-neutral-200 touch-manipulation dark:text-neutral-300 dark:ring-white/15"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {ports.map((port) => {
            const label = port === "taino-bay" ? copy.tainoBay : copy.amberCove;
            const ships = typicalCruiseCallsForPort(port)
              .map((call) => call.ship)
              .join(" · ");
            const href = cruisePath(locale, port);
            const className =
              "flex min-h-14 w-full flex-col items-start justify-center rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-left touch-manipulation hover:border-sky-300 dark:border-sky-900/70 dark:bg-sky-950/40";
            const body = (
              <>
                <span className="text-base font-extrabold text-sky-950 dark:text-sky-50">
                  {label}
                </span>
                {ships ? (
                  <span className="mt-0.5 text-sm font-medium text-sky-900/80 dark:text-sky-100/80">
                    {ships}
                  </span>
                ) : null}
              </>
            );
            if (onSelectPort) {
              return (
                <button
                  key={port}
                  type="button"
                  className={className}
                  onClick={() => {
                    onClose();
                    onSelectPort(port);
                  }}
                >
                  {body}
                </button>
              );
            }
            return (
              <a key={port} href={href} className={className} onClick={onClose}>
                {body}
              </a>
            );
          })}
        </div>
      </div>
    </div>,
    document.body,
  );
}

export function CruiseShipEntry({
  dict,
  locale,
  onSelectPort,
  variant = "inline",
}: CruiseShipEntryProps) {
  const copy = dict.cruise;
  const [chooserOpen, setChooserOpen] = useState(false);
  // `hero` kept as an alias of `inline` (former photo-hero slot).
  const isInline = variant === "inline" || variant === "hero";
  const isBar = variant === "bar";
  const isIcon = variant === "icon";
  const port = defaultCruisePortToday();
  const portsToday = cruisePortsWithShipsToday();

  // No MITUR/dated calls at either pier — cruise mode is closed.
  if (!port) return null;

  const href = cruisePath(locale, port);
  const askPort = portsToday.length > 1;
  const className = isIcon
    ? "flex h-9 w-9 items-center justify-center rounded-full bg-sky-50 text-sky-900 ring-1 ring-sky-200 transition-[transform,background-color,border-color] touch-manipulation hover:bg-sky-100 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 dark:bg-sky-950/50 dark:text-sky-100 dark:ring-sky-800"
    : isBar
      ? "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-900 no-underline transition-[transform,background-color,border-color,width,padding] touch-manipulation hover:border-sky-300 hover:bg-sky-100/80 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100 dark:hover:bg-sky-950/80 sm:w-auto sm:gap-1.5 sm:px-3 sm:text-sm sm:font-bold"
    : isInline
      ? // Beside hero area picker: icon matches picker height; sm+: label pill.
        "inline-flex h-8 w-8 shrink-0 self-center items-center justify-center rounded-full border border-sky-200 bg-sky-50 text-sky-900 no-underline transition-[transform,background-color,border-color,width,padding] touch-manipulation hover:border-sky-300 hover:bg-sky-100/80 active:scale-[0.98] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 dark:border-sky-800 dark:bg-sky-950/50 dark:text-sky-100 dark:hover:bg-sky-950/80 sm:h-auto sm:w-auto sm:gap-2 sm:px-3.5 sm:py-1.5 sm:text-sm sm:font-bold"
      : "flex min-h-14 w-full items-center gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 text-left font-bold text-sky-900 no-underline transition-transform active:scale-[0.98] dark:border-sky-900/70 dark:bg-sky-950/40 dark:text-sky-100";

  return (
    <>
      <a
        href={href}
        aria-label={askPort ? copy.choosePort : copy.shipPill}
        title={askPort ? copy.choosePort : copy.shipPill}
        onClick={(event) => {
          if (
            event.metaKey ||
            event.ctrlKey ||
            event.shiftKey ||
            event.altKey
          ) {
            return;
          }
          if (askPort) {
            event.preventDefault();
            setChooserOpen(true);
            return;
          }
          if (!onSelectPort) return;
          event.preventDefault();
          signalNavPending("soft");
          onSelectPort(port);
        }}
        className={className}
      >
        <Anchor
          className={
            isIcon || isBar
              ? "h-4 w-4 shrink-0"
              : isInline
                ? "h-4 w-4 shrink-0 sm:h-3.5 sm:w-3.5"
                : "h-5 w-5 shrink-0"
          }
          aria-hidden
        />
        {isIcon ? null : isInline || isBar ? (
          <span className="hidden sm:inline">{copy.shipPill}</span>
        ) : (
          copy.shipPill
        )}
      </a>
      <CruisePortChooser
        dict={dict}
        locale={locale}
        open={chooserOpen}
        onClose={() => setChooserOpen(false)}
        onSelectPort={onSelectPort}
      />
    </>
  );
}