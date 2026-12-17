import type { Locale } from "@/i18n/config";

export type SpotlightCaptionFields = {
  title: string;
  time?: string;
  place?: string;
  description?: string;
  /** Gallery slide artist/cover label (expandGallery slots). */
  galleryLabel?: string;
  gallerySlide?: number;
};

const LINEUP_HEAD: Record<Locale, string> = {
  en: "Lineup",
  es: "Cartel",
  fr: "Line-up",
};

/** 4:00 PM → 4pm, 8:30 AM – 3:30 PM → 8:30am */
export function shortCaptionTime(time?: string): string | undefined {
  if (!time?.trim()) return undefined;
  const match = time.match(/(\d{1,2})(?::(\d{2}))?\s*(AM|PM)/i);
  if (!match) return time.trim();
  const hour = match[1];
  const minutes = match[2] && match[2] !== "00" ? `:${match[2]}` : "";
  return `${hour}${minutes}${match[3]!.toLowerCase()}`;
}

function displayTitle(title: string): string {
  return title
    .replace(
      /\s+[—–-]\s+(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Thursdays|Fridays|Saturdays|Sundays)s?\s*$/i,
      "",
    )
    .trim();
}

/** True when a trailing sentence only exists to disambiguate vs other listings. */
export function isCatalogDisambiguationSentence(sentence: string): boolean {
  const t = sentence.trim();
  if (!t) return false;
  if (/^no cover\b/i.test(t) || /^entrada gratis\b/i.test(t)) return false;
  if (/—\s*not\b/i.test(t) || /—\s*no es\b/i.test(t) || /—\s*ni\b/i.test(t)) {
    return true;
  }
  // "… not his Aura Thursday…", "… not Aura’s … the same night"
  if (
    /\bnot\s+(his|her|their|Aura|Hard|Sea|Ultra|the)\b/i.test(t) &&
    /\b(same|night|Sunday|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Dic|Dec|Oct|Nov|Sep)\b/i.test(
      t,
    )
  ) {
    return true;
  }
  if (
    /\b(no es|ni)\b/i.test(t) &&
    /\b(misma|mismo|noche|domingo|jueves|Dic|dic)\b/i.test(t)
  ) {
    return true;
  }
  return false;
}

/** Drop catalog “not X / not Y” tails that clutter Meta captions. */
export function stripCatalogDisambiguation(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return "";
  const sentences = trimmed.split(/(?<=[.!?])\s+/);
  while (sentences.length > 1) {
    const last = sentences[sentences.length - 1]!;
    if (!isCatalogDisambiguationSentence(last)) break;
    sentences.pop();
  }
  return sentences.join(" ").trim();
}

type SplitParts = {
  lead: string;
  lineup: string[];
  contacts: string[];
  extras: string[];
};

function parseNameList(raw: string): string[] {
  return raw
    .split(/\s*,\s*|\s+&\s+/i)
    .flatMap((part) => part.split(/\s+y\s+|\s+and\s+/i))
    .map((n) =>
      n
        .replace(/^(?:plus|with|con|and|y)\s+/i, "")
        .replace(/^(?:international\s+DJ\s+)/i, "")
        .trim(),
    )
    .filter((n) => n.length > 1 && n.length < 60);
}

/**
 * Pull contact / cover crumbs and multi-artist lists into bullets; keep the story as lead.
 */
export function splitSpotlightDescriptionParts(description: string): SplitParts {
  let rest = stripCatalogDisambiguation(description).trim();
  const contacts: string[] = [];
  const extras: string[] = [];

  // Instagram @handles (not URL paths). Trailing dots are sentence punctuation.
  const handleRe = /@([A-Za-z0-9._]*[A-Za-z0-9_])/g;
  for (const match of rest.matchAll(handleRe)) {
    contacts.push(`@${match[1]}`);
  }
  rest = rest
    .replace(/(?:Instagram|IG)\s+@[A-Za-z0-9._]+(?:\s*[·,]\s*@[A-Za-z0-9._]+)*/gi, "")
    .replace(/@([A-Za-z0-9._]*[A-Za-z0-9_])/g, "");

  // WhatsApp / RSVP / plain phone numbers near the end.
  const phoneMatches = [
    ...rest.matchAll(
      /(?:(?:WhatsApp|WA|RSVP|Reservas?|Info|Informaci[oó]n|free reservation)\s*)(\+?\d[\d\s().-]{7,}\d)/gi,
    ),
  ];
  for (const match of phoneMatches) {
    const phone = match[1]?.trim();
    if (phone) contacts.push(phone);
  }
  if (phoneMatches.length) {
    rest = rest.replace(
      /(?:(?:WhatsApp|WA|RSVP|Reservas?|Info|Informaci[oó]n|free reservation)\s*)\+?\d[\d\s().-]{7,}\d/gi,
      "",
    );
  } else {
    const trailingPhone = rest.match(/(\+?\d[\d\s().-]{7,}\d)\s*[.]?\s*$/);
    if (trailingPhone?.[1]) {
      contacts.push(trailingPhone[1].trim());
      rest = rest.slice(0, trailingPhone.index).trim();
    }
  }

  rest = rest
    .replace(/\s*[·|]\s*/g, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/\s+[;,.]+$/g, "")
    .trim();

  // Cover / price crumbs left in the last short sentence (may include "; …").
  const sentences = rest ? rest.split(/(?<=[.!?])\s+/) : [];
  while (sentences.length > 0) {
    const last = sentences[sentences.length - 1]!.trim();
    const coverBit = last.match(
      /^(no cover|entrada gratis|cover(?:\s+at\s+the\s+door)?|gratis|free(?:\s+entry)?|RD\$\s?\d[\d,]*|US\$\s?\d[\d,]*)\b/i,
    );
    if (coverBit && last.length < 100) {
      extras.unshift(coverBit[1]!.trim());
      sentences.pop();
      // If the sentence had more after a semicolon, drop the leftovers (contacts already pulled).
      continue;
    }
    if (sentences.length === 1) break;
    break;
  }
  rest = sentences.join(" ").trim().replace(/[;,\s]+$/g, "");

  const lineup: string[] = [];

  // ", plus A, B, and C" support list — keep headliner in the lead.
  const plusMatch = rest.match(
    /,\s+plus\s+([^—–.]+?)(?=\s*[—–]|\s*[.!]|$)/i,
  );
  if (plusMatch?.[1]) {
    const names = parseNameList(plusMatch[1]);
    if (names.length >= 1) {
      lineup.push(...names);
      rest = (
        rest.slice(0, plusMatch.index) +
        rest.slice((plusMatch.index ?? 0) + plusMatch[0].length)
      )
        .replace(/\s+/g, " ")
        .trim();
    }
  }

  // "with A, B, and C" / "con A, B y C" when there are 2+ artist names.
  // Stop before "at/en <venue>" so "with Nick at Hard Rock, Calle X" is not a lineup.
  if (lineup.length === 0) {
    const withMatch = rest.match(
      /\s+(?:with|con)\s+([^—–.]+?)(?=\s+at\s+|\s+en\s+|\s*[—–]|\s*[.!]|$)/i,
    );
    if (withMatch?.[1]) {
      const names = parseNameList(withMatch[1]).filter(
        (n) => !/^(calle|av\.?|avenida|plaza|carretera|road|street)\b/i.test(n),
      );
      if (names.length >= 2) {
        lineup.push(...names);
        rest = (
          rest.slice(0, withMatch.index) +
          rest.slice((withMatch.index ?? 0) + withMatch[0].length)
        )
          .replace(/\s+/g, " ")
          .trim();
      }
    }
  }

  // Date/time after em dash → its own fact line when long.
  const emDate = rest.match(
    /\s*[—–]\s*((?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Lunes|Martes|Miércoles|Jueves|Viernes|Sábado|Domingo|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)[^.]{0,80})/i,
  );
  if (emDate?.[1] && emDate[1].trim().length > 8) {
    extras.unshift(emDate[1].trim().replace(/[.,;]+$/, ""));
    rest = rest.slice(0, emDate.index).trim().replace(/[.,;]+$/, "");
  }

  return {
    lead: rest
      .replace(/\s+/g, " ")
      .trim()
      .replace(/[.;]+$/g, ""),
    lineup: uniqueStrings(lineup),
    contacts: uniqueStrings(contacts),
    extras: uniqueStrings(extras),
  };
}

function uniqueStrings(items: string[]): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of items) {
    const key = item.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

/**
 * Meta-friendly caption body: title, short lead, lineup/facts as bullets.
 * Strips catalog disambiguation. No URL / hashtags footer.
 */
export function structureSpotlightCaptionBody(
  event: SpotlightCaptionFields,
  locale: Locale = "en",
): string {
  const label = event.galleryLabel?.trim();
  if (label && event.gallerySlide != null) {
    const lines: string[] = [label];
    const title = displayTitle(event.title);
    if (title && !title.toLowerCase().includes(label.toLowerCase())) {
      lines.push("", title);
    }
    const facts: string[] = [];
    const when = shortCaptionTime(event.time);
    if (when) facts.push(`• ${when}`);
    const place = event.place?.trim();
    if (place) facts.push(`• ${place}`);
    if (facts.length) {
      lines.push("", ...facts);
    }
    return lines.join("\n").trim();
  }

  const title = displayTitle(event.title);
  const description = event.description?.trim();
  if (!description) {
    const bits = [title];
    const when = shortCaptionTime(event.time);
    if (when) bits.push(when);
    const place = event.place?.trim();
    if (place) bits.push(place);
    if (bits.length === 1) return title;
    return [title, "", ...bits.slice(1).map((b) => `• ${b}`)].join("\n");
  }

  const { lead, lineup, contacts, extras } =
    splitSpotlightDescriptionParts(description);
  const lines: string[] = [title];

  if (lead) {
    lines.push("", lead);
  }

  if (lineup.length >= 2) {
    lines.push("", `${LINEUP_HEAD[locale]}:`, ...lineup.map((n) => `• ${n}`));
  }

  const facts: string[] = [];
  const when = shortCaptionTime(event.time);
  const place = event.place?.trim();
  const extrasHaveClock = extras.some((extra) =>
    /\d{1,2}(?::\d{2})?\s*(?:AM|PM|A\.M\.|P\.M\.)/i.test(extra),
  );
  // Prefer a full “Friday … at 8:00 PM” extra over a bare “8pm” bullet.
  if (when && !extrasHaveClock) facts.push(`• ${when}`);
  if (place) facts.push(`• ${place}`);
  for (const extra of extras) {
    if (place && extra.toLowerCase().includes(place.toLowerCase())) continue;
    facts.push(`• ${extra}`);
  }
  for (const contact of contacts) {
    facts.push(`• ${contact}`);
  }

  if (facts.length) {
    lines.push("", ...facts);
  }

  return lines.join("\n").trim();
}
