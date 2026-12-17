import type { Locale } from "@/i18n/config";
import type { Event, Venue } from "./types";
import { formatEventPlace } from "./event-location";
import { formatEventDateRange } from "./format-date";
import { SITE_URL } from "./site-url";
import { structureSpotlightCaptionBody } from "./spotlight-caption";

export type SharePlatform =
  | "native"
  | "whatsapp"
  | "facebook"
  | "instagram"
  | "x"
  | "telegram"
  | "email"
  | "copy";

export function getShareBaseUrl(): string {
  if (typeof window !== "undefined") {
    return window.location.origin;
  }
  return SITE_URL;
}

/** Public HTTPS link for social crawlers (Facebook, WhatsApp, etc.). */
export function getCanonicalEventShareUrl(event: Event, locale: Locale): string {
  return `${SITE_URL}/${locale}/event/${event.id}`;
}

/**
 * WhatsApp caches link previews by exact URL with no refresh API. Bump this
 * when OG images change so new shares re-scrape instead of showing the favicon.
 */
export const WHATSAPP_SHARE_CACHE_BUST = "2";

/** Canonical event URL with a WhatsApp-only cache-bust query. */
export function getWhatsAppEventShareUrl(event: Event, locale: Locale): string {
  return `${getCanonicalEventShareUrl(event, locale)}?wa=${WHATSAPP_SHARE_CACHE_BUST}`;
}

export function getEventShareUrl(event: Event, locale: Locale): string {
  return `${getShareBaseUrl()}/${locale}/event/${event.id}`;
}

async function copyText(text: string): Promise<boolean> {
  if (typeof window === "undefined") return false;

  if (window.isSecureContext && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand on mobile HTTP dev URLs.
    }
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand("copy");
    textarea.remove();
    return copied;
  } catch {
    return false;
  }
}

export function buildEventShareText(event: Event, locale: Locale = "en"): string {
  const lineup =
    event.lineup && event.lineup.length > 0
      ? `\n\n${event.lineup.join(" · ")}`
      : "";
  const when = formatEventDateRange(event.date, locale, {
    endDate: event.endDate,
    short: true,
  });
  return `${event.title}\n${when}${event.time ? ` · ${event.time}` : ""}\n${formatEventPlace(event)}${lineup}\n\n${event.description}`;
}

/** Short caption only — no body copy / third-party links that steal WhatsApp's preview. */
export function buildEventShareCaption(
  event: Event,
  locale: Locale = "en",
): string {
  const when = formatEventDateRange(event.date, locale, {
    endDate: event.endDate,
    short: true,
  });
  return `${event.title}\n${when}${event.time ? ` · ${event.time}` : ""}\n${formatEventPlace(event)}`;
}

/**
 * WhatsApp previews the first http(s) URL in the message and is picky about
 * long text ahead of the link. Put the canonical POP URL first, then a short
 * caption (Facebook's sharer only gets `u=`, so it never hit this).
 */
export function buildWhatsAppShareMessage(
  event: Event,
  locale: Locale = "en",
): string {
  const url = getWhatsAppEventShareUrl(event, locale);
  return `${url}\n\n${buildEventShareCaption(event, locale)}`;
}

export function canUseNativeShare(): boolean {
  return (
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    typeof window !== "undefined" &&
    window.isSecureContext
  );
}

const EXTERNAL_SHARE_PLATFORMS = new Set<SharePlatform>([
  "whatsapp",
  "facebook",
  "instagram",
  "x",
  "telegram",
  "email",
]);

export function isExternalSharePlatform(platform: SharePlatform): boolean {
  return EXTERNAL_SHARE_PLATFORMS.has(platform);
}

/** Open a social share URL without navigating away from the current page. */
export function openExternalShare(url: string): boolean {
  if (typeof window === "undefined") return false;

  const link = document.createElement("a");
  link.href = url;
  link.rel = "noopener noreferrer";
  link.style.display = "none";

  // mailto/tel open the handler without replacing the current history entry.
  if (/^(mailto:|tel:|sms:)/i.test(url)) {
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  }

  if (prefersMobileAppShare()) {
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  }

  const popup = window.open(
    url,
    "social-share",
    "noopener,noreferrer,width=600,height=500,scrollbars=yes",
  );
  if (popup) {
    popup.opener = null;
    return true;
  }

  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  link.remove();
  return true;
}

function getMobileFacebookSharerUrl(url: string): string {
  return `https://m.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

function buildFacebookClipboardText(event: Event, locale: Locale): string {
  const canonicalUrl = getCanonicalEventShareUrl(event, locale);
  return `${buildEventShareText(event, locale)}\n\n${canonicalUrl}`;
}

/**
 * Instagram has no public web sharer. The share button copies this caption
 * so the user can paste it into a feed post or Reel. Same structured body as
 * Meta spotlight captions (title / lead / bullets) — no URL or hashtags.
 */
export function buildInstagramClipboardText(
  event: Event,
  locale: Locale,
): string {
  const place =
    formatEventPlace(event).split(",")[0]?.trim() ||
    event.location?.split(",")[0]?.trim() ||
    event.location?.trim() ||
    undefined;
  return structureSpotlightCaptionBody(
    {
      title: event.title,
      time: event.time,
      place,
      description: event.description,
    },
    locale,
  );
}

/**
 * Mobile: copy event details (FB app cannot prefill from localhost/LAN sharer URLs).
 * Caller should alert the user, then call openFacebookApp().
 * Desktop: standard sharer popup.
 */
export async function shareToFacebook(
  event: Event,
  locale: Locale,
): Promise<"opened" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";

  if (prefersMobileAppShare()) {
    const copied = await copyText(buildFacebookClipboardText(event, locale));
    return copied ? "copied" : "failed";
  }

  openExternalShare(getFacebookShareUrl(event, locale));
  return "opened";
}

/** Open the Facebook app composer after the user has acknowledged the clipboard copy. */
export function openFacebookApp(): void {
  if (typeof window === "undefined") return;

  const deepLink = "fb://publish";
  const fallback = "https://www.facebook.com/";
  const startedAt = Date.now();
  let fellBack = false;

  const cleanup = () => {
    document.removeEventListener("visibilitychange", onVisibility);
    window.clearTimeout(timer);
  };

  const onVisibility = () => {
    if (document.visibilityState === "hidden") cleanup();
  };

  document.addEventListener("visibilitychange", onVisibility);

  const link = document.createElement("a");
  link.href = deepLink;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();

  const timer = window.setTimeout(() => {
    cleanup();
    if (!fellBack && Date.now() - startedAt < 2500) {
      fellBack = true;
      openExternalShare(fallback);
    }
  }, 750);
}

/** @deprecated Use shareToFacebook */
export function openFacebookShare(event: Event, locale: Locale): void {
  void shareToFacebook(event, locale);
}

function previewToShareFile(preview: Blob): File {
  return new File([preview], "pop-event-story.png", {
    type: preview.type || "image/png",
  });
}

export function canShareImageFile(file: File): boolean {
  if (typeof navigator === "undefined" || typeof navigator.share !== "function") {
    return false;
  }
  // Older WebKit has share+files but no canShare — treat as allowed.
  if (typeof navigator.canShare !== "function") return true;
  try {
    return navigator.canShare({ files: [file] });
  } catch {
    return false;
  }
}

/**
 * Copy the event description for an Instagram caption. On iPhone/Android, also
 * offer the page-preview image through the system share sheet (Instagram
 * accepts images that way).
 *
 * Keep `navigator.share` text as the short event URL — a long caption in `text`
 * alongside `files` breaks the sheet on iOS/Safari. Clipboard still gets the
 * description for paste-as-caption.
 *
 * File share needs a secure context (https or http://localhost). Phone → Mac
 * via http://192.168.x.x is NOT secure — the sheet will not open (caption only).
 *
 * Do not use `instagram-stories://share` from the website — Instagram rejects
 * it with "The app you shared from doesn't currently support sharing to Stories."
 */
export async function shareToInstagram(
  event: Event,
  locale: Locale,
  preview?: Blob | null,
): Promise<"shared" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";

  const caption = buildInstagramClipboardText(event, locale);
  const url = getCanonicalEventShareUrl(event, locale);
  // Don't await clipboard before share — permissions can burn user activation.
  const copyPromise = copyText(caption);

  if (
    preview &&
    window.isSecureContext &&
    typeof navigator.share === "function"
  ) {
    const file = previewToShareFile(preview);
    if (canShareImageFile(file)) {
      try {
        await navigator.share({
          files: [file],
          title: event.title,
          text: url,
        });
        await copyPromise.catch(() => false);
        return "shared";
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          const copied = await copyPromise.catch(() => false);
          return copied ? "copied" : "failed";
        }
        // Some WebKit builds reject files+text — retry image only.
        try {
          await navigator.share({ files: [file] });
          await copyPromise.catch(() => false);
          return "shared";
        } catch (err2) {
          if (err2 instanceof Error && err2.name === "AbortError") {
            const copied = await copyPromise.catch(() => false);
            return copied ? "copied" : "failed";
          }
        }
      }
    }
  }

  return (await copyPromise.catch(() => false)) ? "copied" : "failed";
}

/** Open the Instagram app (not the Stories share API). */
export function openInstagramApp(): void {
  if (typeof window === "undefined" || !prefersMobileAppShare()) return;

  const link = document.createElement("a");
  link.href = "instagram://app";
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function isViewingShareUrl(url: string): boolean {
  if (typeof window === "undefined") return false;
  const current = window.location.href.split(/[?#]/)[0];
  const target = url.split(/[?#]/)[0];
  return current === target;
}

function prefersMobileAppShare(): boolean {
  return (
    typeof navigator !== "undefined" &&
    /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
  );
}

export function getFacebookShareUrl(event: Event, locale: Locale): string {
  const url = getCanonicalEventShareUrl(event, locale);
  const encodedUrl = encodeURIComponent(url);
  if (prefersMobileAppShare()) {
    return getMobileFacebookSharerUrl(url);
  }
  const quote = encodeURIComponent(event.title);
  return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${quote}`;
}

export function getShareUrl(
  platform: SharePlatform,
  event: Event,
  locale: Locale,
): string | null {
  const url = getCanonicalEventShareUrl(event, locale);
  const text = buildEventShareText(event, locale);

  switch (platform) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(buildWhatsAppShareMessage(event, locale))}`;
    case "facebook":
      return getFacebookShareUrl(event, locale);
    case "instagram":
      return null;
    case "x":
      return `https://twitter.com/intent/tweet?text=${encodeURIComponent(event.title)}&url=${encodeURIComponent(url)}`;
    case "telegram":
      return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(event.title)}`;
    case "email":
      return `mailto:?subject=${encodeURIComponent(event.title)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`;
    case "copy":
    case "native":
      return url;
  }
}

export async function shareEventNative(
  event: Event,
  locale: Locale,
): Promise<"shared" | "cancelled" | "failed"> {
  if (!canUseNativeShare()) return "failed";

  // Prefer the public origin so system shares (WhatsApp, etc.) scrape production OG.
  // Use the WhatsApp cache-bust URL — native share often routes to WhatsApp.
  const url = getWhatsAppEventShareUrl(event, locale);
  const caption = buildEventShareCaption(event, locale);
  const payload: ShareData = {
    title: event.title,
    text: caption,
  };
  // iOS Safari may navigate to `url` after the sheet closes — skip when already on the event page.
  if (!isViewingShareUrl(url)) {
    payload.url = url;
  } else {
    // URL must still appear in the message (first) so WhatsApp can preview it.
    payload.text = `${url}\n\n${caption}`;
  }

  try {
    await navigator.share(payload);
    return "shared";
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") return "cancelled";
    return "failed";
  }
}

export async function copyEventLink(
  event: Event,
  locale: Locale,
): Promise<boolean> {
  return copyText(getCanonicalEventShareUrl(event, locale));
}

export async function shareViaPlatform(
  platform: SharePlatform,
  event: Event,
  locale: Locale,
): Promise<"shared" | "copied" | "opened" | "cancelled" | "failed"> {
  if (platform === "native") {
    const result = await shareEventNative(event, locale);
    if (result === "shared") return "shared";
    if (result === "cancelled") return "cancelled";
    return "failed";
  }

  if (platform === "copy") {
    return (await copyEventLink(event, locale)) ? "copied" : "failed";
  }

  const href = getShareUrl(platform, event, locale);
  if (!href) return "failed";

  openExternalShare(href);
  return "opened";
}

/** @deprecated Use shareViaPlatform or shareEventNative */
export async function shareEvent(event: Event): Promise<boolean> {
  const text = buildEventShareText(event);
  if (canUseNativeShare()) {
    try {
      await navigator.share({
        title: event.title,
        text,
        url: typeof window !== "undefined" ? window.location.href : undefined,
      });
      return true;
    } catch {
      return false;
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
}

/* ── Venue share (sticky bar on /venue/[slug]) ───────────────────────── */

/** Public HTTPS venue link for social crawlers. */
export function getCanonicalVenueShareUrl(
  venue: Pick<Venue, "slug">,
  locale: Locale,
): string {
  return `${SITE_URL}/${locale}/venue/${venue.slug}`;
}

/** Canonical venue URL with a WhatsApp-only cache-bust query. */
export function getWhatsAppVenueShareUrl(
  venue: Pick<Venue, "slug">,
  locale: Locale,
): string {
  return `${getCanonicalVenueShareUrl(venue, locale)}?wa=${WHATSAPP_SHARE_CACHE_BUST}`;
}

export function buildVenueShareCaption(
  venue: Pick<Venue, "name" | "city">,
): string {
  return `${venue.name}\n${venue.city}`;
}

export function buildVenueShareText(
  venue: Pick<Venue, "name" | "city" | "description">,
): string {
  const body = venue.description?.trim();
  return body
    ? `${buildVenueShareCaption(venue)}\n\n${body}`
    : buildVenueShareCaption(venue);
}

export function buildWhatsAppVenueShareMessage(
  venue: Pick<Venue, "slug" | "name" | "city">,
  locale: Locale = "en",
): string {
  const url = getWhatsAppVenueShareUrl(venue, locale);
  return `${url}\n\n${buildVenueShareCaption(venue)}`;
}

export function buildInstagramVenueClipboardText(
  venue: Pick<Venue, "name" | "description">,
): string {
  const description = venue.description?.trim();
  if (description) return description;
  return venue.name.trim();
}

function buildFacebookVenueClipboardText(
  venue: Pick<Venue, "slug" | "name" | "city" | "description">,
  locale: Locale,
): string {
  const canonicalUrl = getCanonicalVenueShareUrl(venue, locale);
  return `${buildVenueShareText(venue)}\n\n${canonicalUrl}`;
}

export function getFacebookVenueShareUrl(
  venue: Pick<Venue, "slug" | "name">,
  locale: Locale,
): string {
  const url = getCanonicalVenueShareUrl(venue, locale);
  const encodedUrl = encodeURIComponent(url);
  if (prefersMobileAppShare()) {
    return getMobileFacebookSharerUrl(url);
  }
  const quote = encodeURIComponent(venue.name);
  return `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}&quote=${quote}`;
}

export async function shareVenueToFacebook(
  venue: Pick<Venue, "slug" | "name" | "city" | "description">,
  locale: Locale,
): Promise<"opened" | "copied" | "failed"> {
  if (typeof window === "undefined") return "failed";

  if (prefersMobileAppShare()) {
    const copied = await copyText(buildFacebookVenueClipboardText(venue, locale));
    return copied ? "copied" : "failed";
  }

  openExternalShare(getFacebookVenueShareUrl(venue, locale));
  return "opened";
}

/**
 * Instagram has no venue story card — copy caption (description or name).
 * Optional native image share is event-only.
 */
export async function shareVenueToInstagram(
  venue: Pick<Venue, "name" | "description">,
): Promise<"copied" | "failed"> {
  if (typeof window === "undefined") return "failed";
  const caption = buildInstagramVenueClipboardText(venue);
  return (await copyText(caption).catch(() => false)) ? "copied" : "failed";
}

export function getVenueShareUrl(
  platform: SharePlatform,
  venue: Pick<Venue, "slug" | "name" | "city" | "description">,
  locale: Locale,
): string | null {
  const url = getCanonicalVenueShareUrl(venue, locale);
  const text = buildVenueShareText(venue);

  switch (platform) {
    case "whatsapp":
      return `https://wa.me/?text=${encodeURIComponent(buildWhatsAppVenueShareMessage(venue, locale))}`;
    case "facebook":
      return getFacebookVenueShareUrl(venue, locale);
    case "instagram":
      return null;
    case "x":
      return `https://twitter.com/intent/tweet?text=${encodeURIComponent(venue.name)}&url=${encodeURIComponent(url)}`;
    case "telegram":
      return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(venue.name)}`;
    case "email":
      return `mailto:?subject=${encodeURIComponent(venue.name)}&body=${encodeURIComponent(`${text}\n\n${url}`)}`;
    case "copy":
    case "native":
      return url;
  }
}

export async function shareVenueNative(
  venue: Pick<Venue, "slug" | "name" | "city">,
  locale: Locale,
): Promise<"shared" | "cancelled" | "failed"> {
  if (!canUseNativeShare()) return "failed";

  const url = getWhatsAppVenueShareUrl(venue, locale);
  const caption = buildVenueShareCaption(venue);
  const payload: ShareData = {
    title: venue.name,
    text: caption,
  };
  if (!isViewingShareUrl(url)) {
    payload.url = url;
  } else {
    payload.text = `${url}\n\n${caption}`;
  }

  try {
    await navigator.share(payload);
    return "shared";
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") return "cancelled";
    return "failed";
  }
}

export async function copyVenueLink(
  venue: Pick<Venue, "slug">,
  locale: Locale,
): Promise<boolean> {
  return copyText(getCanonicalVenueShareUrl(venue, locale));
}

export async function shareVenueViaPlatform(
  platform: SharePlatform,
  venue: Pick<Venue, "slug" | "name" | "city" | "description">,
  locale: Locale,
): Promise<"shared" | "copied" | "opened" | "cancelled" | "failed"> {
  if (platform === "native") {
    const result = await shareVenueNative(venue, locale);
    if (result === "shared") return "shared";
    if (result === "cancelled") return "cancelled";
    return "failed";
  }

  if (platform === "copy") {
    return (await copyVenueLink(venue, locale)) ? "copied" : "failed";
  }

  const href = getVenueShareUrl(platform, venue, locale);
  if (!href) return "failed";

  openExternalShare(href);
  return "opened";
}
