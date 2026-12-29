import * as cheerio from "cheerio";

import { SITE_URL } from "./site-url";

const USER_AGENT = `Mozilla/5.0 (compatible; EventDR/1.0; +${SITE_URL})`;
const FETCH_TIMEOUT_MS = 12_000;
const MAX_CONTENT_CHARS = 14_000;
const MAX_PAGES_PER_CITY = 8;
const QUEHAY_ORIGIN = "https://quehayrd.com.do";

/** Cabarete bills are filed under the Sosúa city board. */
export const QUEHAY_CITY_BOARDS = [
  { city: "sosua", label: "Qué Hay RD · Sosúa / Cabarete" },
  { city: "puerto-plata", label: "Qué Hay RD · Puerto Plata" },
] as const;

export type QueHayListing = {
  title: string;
  dateText: string;
  venue: string;
  price: string;
  category: string;
  url: string;
};

export function queHayListingUrl(city: string, page: number): string {
  const params = new URLSearchParams({
    city,
    page: String(page),
    kind: "event",
  });
  return `${QUEHAY_ORIGIN}/eventos?${params.toString()}`;
}

function absoluteQueHayUrl(href: string): string {
  try {
    return new URL(href, QUEHAY_ORIGIN).toString();
  } catch {
    return href;
  }
}

function cleanText(value: string | undefined): string {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

/**
 * Qué Hay streams event cards outside `<main>`, so the generic scrapeUrl
 * reader misses them. Parse the listing cards directly.
 */
export function parseQueHayListingHtml(html: string): QueHayListing[] {
  const $ = cheerio.load(html);
  const listings: QueHayListing[] = [];
  const seen = new Set<string>();

  $("article.event-card").each((_, el) => {
    const card = $(el);
    const href =
      card.find("h3 a").attr("href") ??
      card.find("a.card-hit-area").attr("href") ??
      "";
    const title = cleanText(card.find("h3 a").first().text());
    if (!title || !href) return;

    const url = absoluteQueHayUrl(href.split("#")[0] ?? href);
    const key = url.split("?")[0] ?? url;
    if (seen.has(key)) return;
    seen.add(key);

    const dateText = cleanText(
      card.find(".event-meta").not(".event-place").first().text(),
    );
    const venue = cleanText(card.find(".event-place").first().text());
    const price = cleanText(card.find(".card-bottom .price").first().text());
    const category = cleanText(card.find(".category-badge").first().text());

    listings.push({ title, dateText, venue, price, category, url });
  });

  return listings;
}

export function formatQueHayListings(
  listings: QueHayListing[],
  boardLabel: string,
): string {
  if (listings.length === 0) return "";
  const lines = [
    `${boardLabel} — ${listings.length} listed events`,
    ...listings.map((item) =>
      [
        `Event: ${item.title}`,
        item.dateText ? `Date: ${item.dateText}` : "",
        item.venue ? `Venue: ${item.venue}` : "",
        item.category ? `Category: ${item.category}` : "",
        item.price ? `Price: ${item.price}` : "",
        `URL: ${item.url}`,
      ]
        .filter(Boolean)
        .join("\n"),
    ),
  ];
  return lines.join("\n\n").slice(0, MAX_CONTENT_CHARS);
}

async function fetchQueHayHtml(url: string): Promise<string> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml",
      },
      redirect: "follow",
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      throw new Error(`Qué Hay fetch failed (${res.status}): ${url}`);
    }
    return await res.text();
  } finally {
    clearTimeout(timer);
  }
}

function listingFingerprint(listings: QueHayListing[]): string {
  return listings
    .map((item) => item.url.split("?")[0] ?? item.url)
    .sort()
    .join("|");
}

async function crawlQueHayCity(
  city: string,
  label: string,
): Promise<{ query: string; content: string; fetchedAt: string; source: "url" } | null> {
  const collected: QueHayListing[] = [];
  const seen = new Set<string>();
  let previousFingerprint = "";

  for (let page = 1; page <= MAX_PAGES_PER_CITY; page += 1) {
    const url = queHayListingUrl(city, page);
    let html: string;
    try {
      html = await fetchQueHayHtml(url);
    } catch (err) {
      console.warn(`Qué Hay skipped for "${url}":`, err);
      break;
    }

    const listings = parseQueHayListingHtml(html);
    const fingerprint = listingFingerprint(listings);
    // Later pages repeat the last board when Qué Hay has no more results.
    if (!fingerprint || fingerprint === previousFingerprint) break;
    previousFingerprint = fingerprint;

    for (const listing of listings) {
      const key = listing.url.split("?")[0] ?? listing.url;
      if (seen.has(key)) continue;
      seen.add(key);
      collected.push(listing);
    }
  }

  const content = formatQueHayListings(collected, label);
  if (content.trim().length < 80) return null;
  return {
    query: label,
    content,
    fetchedAt: new Date().toISOString(),
    source: "url",
  };
}

/** Read Sosúa (incl. Cabarete) and Puerto Plata boards, paginating until repeat. */
export async function crawlQueHayListings(): Promise<
  Array<{ query: string; content: string; fetchedAt: string; source: "url" }>
> {
  const results = await Promise.all(
    QUEHAY_CITY_BOARDS.map((board) => crawlQueHayCity(board.city, board.label)),
  );
  return results.filter((row): row is NonNullable<typeof row> => row != null);
}
