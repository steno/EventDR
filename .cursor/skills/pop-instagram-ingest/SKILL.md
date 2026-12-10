---
name: pop-instagram-ingest
description: >-
  Discovers new North Coast DR events from monitored Instagram accounts, posts,
  Reels, Stories, and hashtags using a logged-in browser, adds only verified new
  events to POP Events seeds, and confirms ingest. Use for Friday Instagram
  discovery (primary), weekend flyer scouts, or refreshing Dominican coverage.
  Do not run a second full catalog scan on Sunday.
---

# POP Events — Instagram ingest

Browser-led discovery for Instagram event posts that the public API crawl misses. Add only verified, new North Coast events; never infer missing facts.

Requires an Instagram login in the Cursor browser. Do not bypass login challenges, CAPTCHAs, rate limits, or private-account controls.

Source of truth: `src/lib/instagram-sources.ts` — Friday uses `INSTAGRAM_TIER_A` via `instagramAccountsForScan("friday")`; monthly / full pass uses `INSTAGRAM_ACCOUNTS` (A then B).

## Cadence (catalog desk habit)

| When | What |
|------|------|
| **Friday morning (primary)** | Logged-in discovery on **Tier A only** (~27 VIP handles) — weekend bills first. Catalog desk habit; not a Cursor Automation yet. |
| **Sunday** | Do **not** repeat a full Instagram catalog scan. Light catch-up only if Friday was thin or blocked (still Tier A, not the full list). |
| **Monthly / as asked** | Full catalog: Tier A then Tier B via `instagramAccountsForScan("full")`. |
| **Other days** | Only when the user asks for a targeted refresh. |

Tier A was cut from ~10 weeks of seed yield (Aug–Oct 2026). Defer Cursor Automation until the Friday Tier A stop-rule (“new since last Friday”) feels boringly reliable.

## Checklist

```text
Instagram ingest:
- [ ] 1. Confirm browser login and scope
- [ ] 2. Scan monitored profiles (priority order; weekend focus on Friday)
- [ ] 3. Scan recent Stories and Reels
- [ ] 4. Search local hashtags and venue names
- [ ] 5. Verify dates, venue, admission, and source
- [ ] 6. Dedupe against seeds and live/moderation data
- [ ] 7. Add EN/ES/FR seeds and authentic images (not from Instagram)
- [ ] 8. SEED_CREATED_AT + POP opinion; ageHint when stated or adult-entertainment bill; new venues get tip + assessment; map pin checked for every new seed
- [ ] 9. Confirm or trigger API ingest
- [ ] 10. Report candidates, additions, skips, and blockers
```

## 1. Scope and safety

Include public events in Puerto Plata (including Cofresí and Maimón), Sosúa, Cabarete, Costambar, and Playa Dorada. For the current 2026 discovery pass, use an explicit window from the run date through **2026-12-31**. Include clearly recurring events only when an official source confirms that the schedule remains active in this window. On Friday runs, prioritize Fri–Sun (and next-week advance) flyers over stale mid-week promos.

Skip:

- Events outside the North Coast
- Expired posts, vague teasers, and posts with no verifiable date or venue
- Marketplace, real-estate, ordinary restaurant promotions, and private gatherings
- Duplicates already on POP Events or in moderation

Use Instagram only for read-only discovery. Do not like, follow, comment, message, share, save, or publish. If Instagram requests a login checkpoint, CAPTCHA, passkey, or account confirmation, stop and ask the user to complete it.

## 2. Browser setup

1. List existing browser tabs.
2. Open Instagram if no suitable tab exists.
3. Lock the Instagram tab before the scan; unlock it when all browser work is complete.
4. Confirm the account is logged in by checking that the home/profile UI is available.
5. Preserve the user's active tab when possible.

Do not request or handle the user's Instagram password.

## 3. Profile scan

Read `instagramAccountsForScan(cadence)` (`friday` by default; `full` only when the user asks for a monthly / full pass). Scan each profile in **listed order**. For each account:

1. Review posts and Reels published since the previous **Friday** scan (or last successful discovery run). When no prior point is known, review the latest 24 items plus pinned posts and relevant highlights; continue farther back when needed to find advance announcements dated through 2026-12-31.
2. Prefer stopping an account early when the visible grid shows only older posts already reviewed — on Friday, finish Tier A and stop; do not wander into Tier B unless the user asked for a full pass.
3. Open likely event flyers/captions and record:
   - title or performer
   - date and time
   - venue and city
   - admission price, ticket link, phone, or reservation method
   - canonical Instagram post/Reel URL
   - organizer handle
4. Inspect carousel slides when event details are split across images.
5. Use visible caption text first; use flyer text only when legible.

For Stories, inspect only currently public Stories from monitored accounts. Capture a stable profile URL plus the organizer handle and exact visible details. Because Story URLs expire, prefer a linked post, ticket page, or organizer profile as `sourceUrl` when available.

## 4. Discovery beyond monitored profiles

Search Instagram for:

- `#puertoplata`, `#sosua`, `#cabarete`, `#cofresi`, `#maimon`, `#costanorterd`
- `#eventosdominicanos`, `#eventospuertoplata`, `#eventoscabarete`
- `Puerto Plata concierto`, `Sosúa fiesta`, `Cabarete live music`
- `merengue`, `bachata`, `típico`, `urbano`, `DJ`, `karaoke`, `open mic`
- Known venue names from `src/lib/venues-seed.ts`

Only follow public results tied to a concrete North Coast event. Prefer the organizer, venue, artist, ticket seller, or municipal/tourism account over repost aggregators.

## 5. Verify and dedupe

Keep a candidate list with title, date, venue, city, source URL, and confidence notes.

Before editing:

- Search `src/data/seeds/fallback.*.json`, `src/data/seeds/recurring.*.json`, and `src/lib/curated-events.ts`
- Check the live site and moderation queue when available
- Treat the same date + venue + performer/title as a duplicate even when the post URL differs
- Cross-check ambiguous flyers with a second official source

Reject candidates whose date, place, or event identity cannot be verified, or whose date falls outside the active discovery window. Never convert comments, an old recurring post, or speculative captions into future occurrences.

## 6. Add verified events

For each new event:

1. Add matching EN, ES, and FR entries to `src/data/seeds/fallback.{en,es,fr}.json`.
2. Use one stable event `id` across locales and set `sourceType: "instagram"` when supported.
3. Do not put one-off seeds in the thin loaders under `src/lib/`.
4. Preserve the canonical post/Reel URL as `sourceUrl`; add `ticketUrl`, `admissionPrice`, `isFree`, `callForPricing`, and `phone` when verified.
5. Follow existing date, time, category, venue, and localization conventions.
6. Source authentic event and venue images from Google Maps/Places, the official website, or the ticket page — **not** from Instagram CDN scrapes of posts, Stories, or Reels. **Exception:** when the user attaches flyer/event images in the chat, treat those as POP-supplied and wire them as heroes immediately (copy + `event-images` + attributions). Update image maps and `public/events/ATTRIBUTIONS.md`; never substitute generic stock for a named event or venue. See the policy in `public/events/ATTRIBUTIONS.md`.
7. Add a new venue and venue image only when required and supported by reliable location information. Verify the map pin per `.cursor/rules/seed-recently-added.mdc` §3b: reuse an existing venue pin only when it is this place; for a new venue, store the Google Maps / Places coordinates, or the stated spot when Maps has no listing.
8. Add the new event `id` to `SEED_CREATED_AT` in `src/lib/seed-created-at.ts` (commit-day noon UTC) so it appears on home **Recently added**.
9. **POP event opinion (required):** add a unique opinion for the new event `id` in `event-opinions-seed.ts` or `event-opinions-seed-more.ts` (EN body + ES/FR). Specific contrast/tradeoff — no generic blurbs. Ingest drafts are not a substitute for in-repo seed opinions.
10. **Age hint (when known):** if the post/flyer explicitly states age policy (`18+`, `21+`, adults-only, kids pricing, family fest, “not for kids”, etc.), **or** the night is clearly adult-restricted (gogo / stripper / exotic dance, casino gambling), set the same `ageHint` on EN/ES/FR seeds. Omit when unknown — do not infer from generic nightlife or category alone. See `.cursor/rules/seed-recently-added.mdc` §5.
11. **New venue tip + assessment (required when the venue is new):** add `VENUE_TIP_COPY` in `venue-assessment-tips.ts` and matching `editorial()` in `venue-assessments-seed.ts`. See `.cursor/rules/seed-recently-added.mdc`.

If an Instagram post lacks enough detail, leave it in the report as a candidate instead of seeding it.

Do not mark seeding complete until steps 8–11 are done for every added event (and tip/assessment for every new venue).

Do not commit unless the user or the active automation explicitly asks.

## 7. Ingest and moderation

After additions, or when the user requests a refresh:

```bash
curl -sS -X POST "https://pop-event.com/api/ingest" -H "Authorization: Bearer $CRON_SECRET"
```

Then hand off to `https://pop-event.com/en/moderate`. Approve only verified North Coast events.

## 8. Report

Summarize:

- Accounts scanned and any inaccessible accounts
- Posts/Reels/Stories reviewed
- Candidates found, added, and skipped with reasons
- Files changed
- Ingest result
- Login, rate-limit, or verification blockers

## Related

- Data: `src/lib/instagram-sources.ts`
- Rule: `.cursor/rules/instagram-weekly.mdc`
- Skill: `pop-content-pipeline`
- Action: `.github/workflows/weekly-event-ingest.yml` (public-profile and web-search fallback only)
