"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { Map as MapIcon, Search, X } from "lucide-react";
import { HeaderPrefsMenu } from "@/components/HeaderPrefsMenu";
import { IntentLink } from "@/components/IntentLink";
import { getBrandAssets } from "@/lib/brand-assets";
import { clearHomeArea } from "@/lib/cities";
import { markOnboardingSeen } from "@/lib/onboarding";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

interface AppHeaderProps {
  locale: Locale;
  dict: Dictionary;
  /** Reset in-page home state (search, area URL) when already on `/[locale]`. */
  onLogoClick?: () => void;
  /** Extra actions for wide screens (Saved, Add, etc.). Hidden below `lg`. */
  desktopActions?: ReactNode;
  /** Desktop search between logo and actions (`lg+`). Hidden on smaller screens. */
  search?: ReactNode;
  /** Mobile search icon (`<lg`). Panel lives beside the header in the caller. */
  searchToggle?: {
    open: boolean;
    onToggle: () => void;
    controlsId: string;
  };
  /**
   * `belowLg` hides the prefs menu from `lg` up — home discover puts
   * language and theme on the desktop discover bar instead.
   */
  prefs?: "always" | "belowLg";
}

export function AppHeader({
  locale,
  dict,
  onLogoClick,
  desktopActions,
  search,
  searchToggle,
  prefs = "always",
}: AppHeaderProps) {
  const pathname = usePathname();
  const homeHref = `/${locale}`;
  const mapHref = `/${locale}/map`;
  const onHome = pathname === homeHref;
  const onMap = pathname === mapHref;

  useEffect(() => {
    if (onMap) markOnboardingSeen("map-feature-seen");
  }, [onMap]);

  const brand = getBrandAssets();
  /** Match ThemeToggle / SoundCloud — not the older glass `white/7%` fill. */
  const headerIconClass = `
    flex h-9 w-9 shrink-0 items-center justify-center rounded-full
    bg-white/85 shadow-sm ring-1 backdrop-blur
    dark:bg-neutral-800/85
    transition-colors active:scale-95 touch-manipulation
    focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500
  `;

  return (
    <div className="flex items-center gap-3 pt-3 pb-4 lg:pb-5">
      <Link
        href={homeHref}
        aria-label={dict.seo.siteName}
        className="shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
        onClick={(e) => {
          // Logo always means a fresh home — drop remembered city/area.
          clearHomeArea();
          if (onHome) {
            e.preventDefault();
            onLogoClick?.();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        }}
      >
        <Image
          src={brand.headerLogoWebp}
          alt={dict.seo.siteName}
          width={192}
          height={192}
          // Splash already preloads + fetchPriority=high this asset; skip competing priority.
          className="h-14 w-auto object-contain sm:h-20 no-photo-filter"
        />
      </Link>
      {search ? (
        <div className="hidden min-w-0 flex-1 px-2 lg:block">
          <div className="w-full max-w-md lg:max-w-xl xl:max-w-2xl">{search}</div>
        </div>
      ) : null}
      <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
        {desktopActions ? (
          <div className="mr-1 hidden items-center gap-1.5 lg:flex">
            {desktopActions}
          </div>
        ) : null}
        {/* Desktop only — mobile Map lives in BottomNav. */}
        <IntentLink
          href={mapHref}
          aria-label={dict.nav.map}
          title={dict.nav.map}
          aria-current={onMap ? "page" : undefined}
          className={`
            hidden h-10 shrink-0 items-center gap-1.5 rounded-full
            px-3.5 text-sm font-bold tracking-tight
            ring-2 transition-[color,background-color,box-shadow,transform]
            active:scale-[0.98] touch-manipulation lg:inline-flex
            focus-visible:outline focus-visible:outline-2
            focus-visible:outline-offset-2 focus-visible:outline-orange-500
            ${
              onMap
                ? "bg-orange-500/12 text-orange-700 ring-orange-500/70 hover:bg-orange-500/18 dark:bg-orange-400/15 dark:text-orange-300 dark:ring-orange-400/60"
                : "bg-white/85 text-orange-700 ring-orange-500/45 hover:bg-orange-500/10 hover:ring-orange-500/70 dark:bg-neutral-800/85 dark:text-orange-300 dark:ring-orange-400/45 dark:hover:bg-orange-400/10 dark:hover:ring-orange-400/70"
            }
          `}
        >
          <MapIcon className="h-4 w-4" strokeWidth={2.25} aria-hidden />
          <span>{dict.nav.map}</span>
        </IntentLink>
        {/* SoundCloudHeaderToggle — hidden for now */}
        <div className={prefs === "belowLg" ? "lg:hidden" : undefined}>
          <HeaderPrefsMenu locale={locale} dict={dict} />
        </div>
        {searchToggle ? (
          <button
            type="button"
            className={`${headerIconClass} ${search ? "lg:hidden" : ""} ${
              searchToggle.open
                ? "text-orange-600 ring-orange-400/70 hover:text-orange-700 dark:text-orange-300 dark:ring-orange-300/50 dark:hover:text-orange-200"
                : "text-neutral-500 ring-neutral-200/70 hover:text-neutral-900 dark:text-neutral-300 dark:ring-neutral-700/70 dark:hover:text-neutral-100"
            }`}
            aria-label={searchToggle.open ? dict.search.close : dict.search.open}
            title={searchToggle.open ? dict.search.close : dict.search.open}
            aria-expanded={searchToggle.open}
            aria-controls={searchToggle.controlsId}
            onClick={searchToggle.onToggle}
          >
            {searchToggle.open ? (
              <X className="h-4 w-4" aria-hidden />
            ) : (
              <Search className="h-4 w-4" aria-hidden />
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
