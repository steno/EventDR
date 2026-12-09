"use client";

import { Ellipsis, Lightbulb, LightbulbOff } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTheme } from "@/hooks/useTheme";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface HeaderPrefsMenuProps {
  locale: Locale;
  dict: Dictionary;
}

const triggerClassName = `
  flex h-9 w-9 shrink-0 items-center justify-center rounded-full
  bg-white/85 shadow-sm ring-1 backdrop-blur
  text-neutral-500 ring-neutral-200/70
  transition-colors active:scale-95 touch-manipulation
  hover:text-neutral-900
  dark:bg-neutral-800/85 dark:text-neutral-300 dark:ring-neutral-700/70
  dark:hover:text-neutral-100
  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-orange-500
`;

export function HeaderPrefsMenu({ locale, dict }: HeaderPrefsMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        className={`${triggerClassName} ${
          open
            ? "text-orange-600 ring-orange-400/70 dark:text-orange-300 dark:ring-orange-300/50"
            : ""
        }`}
        aria-label={dict.nav.prefs}
        title={dict.nav.prefs}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((value) => !value)}
      >
        <Ellipsis className="h-4 w-4" strokeWidth={2.25} aria-hidden />
      </button>

      {open ? (
        <div
          id={panelId}
          role="dialog"
          aria-label={dict.nav.prefs}
          className="
            absolute right-0 top-full z-40 mt-1.5 w-[13.75rem]
            origin-top-right rounded-2xl bg-white/95 p-2.5 shadow-lg
            ring-1 ring-neutral-200/80 backdrop-blur
            dark:bg-neutral-900/95 dark:ring-neutral-700/80
          "
        >
          <div className="flex flex-col gap-2.5">
            <div>
              <p className="px-1 pb-1.5 text-[11px] font-semibold tracking-wide text-neutral-500 dark:text-neutral-400">
                {dict.lang.switchTo}
              </p>
              <LanguageSwitcher
                locale={locale}
                dict={dict}
                variant="expanded"
              />
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? dict.theme.light : dict.theme.dark}
              title={isDark ? dict.theme.light : dict.theme.dark}
              className="
                flex w-full items-center justify-between gap-2 rounded-xl
                bg-neutral-100/80 px-2 py-1.5 text-left
                touch-manipulation transition-colors active:scale-[0.98]
                hover:bg-neutral-200/80 dark:bg-neutral-800/80 dark:hover:bg-neutral-700/80
                focus-visible:outline focus-visible:outline-2
                focus-visible:outline-offset-2 focus-visible:outline-orange-500
              "
            >
              <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-200">
                {dict.theme.label}
              </span>
              <span
                className="
                  flex h-9 w-9 shrink-0 items-center justify-center rounded-full
                  bg-white/85 shadow-sm ring-1 ring-neutral-200/70
                  text-neutral-600 dark:bg-neutral-800/85 dark:ring-neutral-700/70
                  dark:text-neutral-300
                "
                aria-hidden
              >
                {isDark ? (
                  <Lightbulb className="h-4 w-4" />
                ) : (
                  <LightbulbOff className="h-4 w-4" />
                )}
              </span>
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
