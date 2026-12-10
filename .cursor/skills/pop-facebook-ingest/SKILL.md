---
name: pop-facebook-ingest
description: >-
  Discovers new North Coast DR events from monitored Facebook groups and event
  pages, adds only new entries to fallback seeds, then confirms server ingest.
  Use when the user asks for Facebook ingest, refresh Facebook groups, Sunday
  Facebook events, or browser group event discovery for pop-event.com.
---

# POP Events — Facebook group ingest

Browser-led discovery for events API crawl misses (login walls). **Add only new** North Coast events. Do not invent details.

Requires Facebook login in the browser. Jina/crawl alone is not enough for group feeds.

Source of truth for URLs: `src/lib/facebook-groups.ts` (`FACEBOOK_GROUPS`, `FACEBOOK_EVENT_PAGES`).

## Checklist

```
Facebook ingest:
- [ ] 1. Confirm login + scope
- [ ] 2. Scan Events tabs (groups + pages)
- [ ] 3. Search Discussions
- [ ] 4. Promoter / press watch
- [ ] 5. Filter + dedupe vs site
- [ ] 6. Add seeds + valid event/venue images (EN/ES/FR) if any new
- [ ] 7. Optional: FACEBOOK_SEED_EVENT_IDS
- [ ] 8. Confirm / trigger API ingest
- [ ] 9. Report + hand off to moderate
```

## 1. Scope

**Include:** Puerto Plata (including Cofresí and Maimón), Sosúa, Cabarete, Costambar, Playa Dorada. For the current 2026 discovery pass, search from the run date through **2026-12-31**. Include recurring events only when an official source confirms that the schedule remains active in this window.

**Skip:** real-estate / marketplace / buy-sell; Santiago / Cibao ticket spam; duplicates already on pop-event.com or in `src/data/seeds/fallback.*.json`; vague posts with no date/place.

Before editing seeds, skim existing ids in:

- `src/data/seeds/fallback.en.json`, `fallback.es.json`, `fallback.fr.json`
- `src/data/seeds/recurring.*.json` (recurring schedules only)
- Live site / moderate queue when useful

## 2. Events tabs

For each entry in `FACEBOOK_GROUPS` and `FACEBOOK_EVENT_PAGES`, open `{url}/events` (pages: also the page root). Collect events in the active discovery window that are not already seeded. Review pinned and older announcement posts when necessary to catch events announced well in advance.

| Kind | Labels |
|------|--------|
| Groups | Everything Sosúa, Costambar, Everything Puerto Plata, Expats Sosúa/Cabarete, Everything Cabarete |
| Pages | Cabarete Classic, El Carey Día y Noche, Cabarete Jazz Festival, GRAAN Events Planners, Ayuntamiento de Puerto Plata, Disco Club Brugal |

Helpers: `facebookGroupEventUrls()`, `facebookEventPageUrls()`.

## 3. Discussion search

In each group, search for:

`evento`, `concierto`, `música en vivo`, `merengue`, `bachata`, `típico`, `urbano`, `boletería`, `live music`, `saturday`, `fiesta`, `open mic`, `this weekend`

Prefer posts with a concrete date, venue/area, and a Facebook event or ticket link.

## 4. Promoter / press watch

Quick pass (North Coast only):

- Puerto Plata Digital, Infotur Dominicano
- cabaretejazz.com, todotickets.do, tix.do (filter out non–North Coast)
- For logged-in Instagram posts, Reels, and Stories, use skill `pop-instagram-ingest` rather than duplicating that scan here

## 5. Filter & dedupe

Keep a working list: title, date, place, `sourceUrl`, ticket URL if any. Drop anything outside the active discovery window, anything that fails the scope rules, or anything that already exists (same Facebook event URL, same id, or clearly same show/date/venue). Never infer future occurrences from an old recurring post.

## 6. Add seeds (only when new)

For each **new** event:

1. Add matching objects to `src/data/seeds/fallback.en.json`, `fallback.es.json`, and `fallback.fr.json`
2. Same `id` across locales; include `sourceUrl` when from Facebook/Instagram
3. Do not edit the thin loaders in `src/lib/fallback-events.ts` / `src/lib/recurring-events.ts` for seed content
4. Match existing field patterns (`category`, `location`, `venue` / `venueSlug`, `format: "physical"`, dates as `YYYY-MM-DD`)
5. **Admission & contact (required when known):** set `ticketUrl` and/or `admissionPrice` (e.g. `RD$250`, `US$210`) or `isFree: true` / `callForPricing: true`; always add `phone` when an organizer/venue number exists (also on the venue in `venues-seed.ts`). Wire curated maps in `event-tickets.ts` / `event-phone.ts` when useful.
6. **Images (required for every new event):** source **authentic** event + venue photos — this place, this team, this night.
   - Save under `popevent-images/`, sync via `node scripts/sync-event-images.mjs`
   - Map event id in `event-images.ts` and venue slug in `venue-images.ts`
   - Prefer Google Maps/Places photos, official sites, ticket OG (Eventbrite/tix.do), local press, or POP-shot scenes
   - **Do not scrape Instagram or Facebook** for venue/event heroes (discovery `sourceUrl` only)
   - **Do not use Unsplash / generic stock** for branded teams or named North Coast venues
   - When introducing a **new venue**, always add both venue seed + venue image
   - Policy: `public/events/ATTRIBUTIONS.md`
7. **POP event opinion (required):** add a unique seed opinion for the new event `id` in `event-opinions-seed.ts` / `event-opinions-seed-more.ts` (EN body + ES/FR). Prefer Google Places / official research; if evidence is thin, write a cautious specific tip from verified schedule/venue facts — never a generic blurb, and never skip. Server ingest drafts (`eventOpinionDrafts`) are a backup for live crawls, not a substitute for seeding opinions on new seed events.
8. **Age hint (when known):** if the source explicitly states age policy (`18+`, `21+`, adults-only, kids pricing, family fest, “not for kids”, etc.), **or** the night is clearly adult-restricted (gogo / stripper / exotic dance, casino gambling), set the same `ageHint` on EN/ES/FR seeds. Omit when unknown — do not infer from generic nightlife or category alone. See `.cursor/rules/seed-recently-added.mdc` §5.
9. **New venue tip + assessment (required when the venue is new):** add unique tip copy in `venue-assessment-tips.ts` (`VENUE_TIP_COPY`) and matching `editorial()` in `venue-assessments-seed.ts`. Refresh an existing tip only when new nights change the guest send.
10. **Home Recently added (required):** add the new event `id` to `SEED_CREATED_AT` in `src/lib/seed-created-at.ts` (commit-day noon UTC). Without it, the event will not show on the home “Recently added” rail.
11. **Map pin (required):** check the coordinates the map section will use. Existing venue: confirm the saved pin is this place, and set event `lat`/`lng` when the night is hosted somewhere else. New venue: store the Google Maps / Places pin, or the stated spot when Maps has no listing. See `.cursor/rules/seed-recently-added.mdc` §3b.

Do not mark seeding complete until opinion + `SEED_CREATED_AT` + map pin (and tip/assessment for new venues) are done. Full checklist: `.cursor/rules/seed-recently-added.mdc`.

Do **not** commit unless the user asks.

If there are zero new events, say so and skip file edits.

Server ingest (`POST /api/ingest`) also:
- sources OG/JSON-LD images from `sourceUrl`/`ticketUrl` (and curated venue fallbacks)
- drafts POP expert opinions when Google Places + OpenAI are configured (saved as drafts for review; never auto-published)

## 7. Facebook seed API ids (when relevant)

If the event should be re-seeded via `POST /api/seed/facebook-events`, add its `id` to `FACEBOOK_SEED_EVENT_IDS_BASE` in `src/lib/facebook-groups.ts`.

## 8. Server ingest

After seeds (or if seeds unchanged but user wants a refresh):

```bash
curl -sS -X POST "https://pop-event.com/api/ingest" -H "Authorization: Bearer $CRON_SECRET"
```

Optional full Sunday seed chain (same as GitHub Action):

```bash
curl -sS -X POST "https://pop-event.com/api/seed/curated-events" -H "Authorization: Bearer $CRON_SECRET"
curl -sS -X POST "https://pop-event.com/api/seed/facebook-events" -H "Authorization: Bearer $CRON_SECRET"
curl -sS -X POST "https://pop-event.com/api/ingest" -H "Authorization: Bearer $CRON_SECRET"
```

Or confirm **Weekly event ingest** succeeded on GitHub.

## 9. Report & handoff

Summarize:

- Groups/pages scanned
- Candidates found vs added vs skipped (with reason)
- Files touched
- Ingest HTTP result or Action status

Then: moderate at https://pop-event.com/en/moderate — approve North Coast only.

For social + partner copy after ingest, use skill `pop-content-pipeline`.

## Related

- Rule: `.cursor/rules/facebook-groups-weekly.mdc`
- Data: `src/lib/facebook-groups.ts`
- Skill: `pop-instagram-ingest`
- Skill: `pop-content-pipeline`
- Action: `.github/workflows/weekly-event-ingest.yml`
