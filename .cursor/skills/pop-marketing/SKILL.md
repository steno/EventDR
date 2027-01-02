---
name: pop-marketing
description: >-
  POP Events marketing desk. Use when the user says marketing, Sunday pipeline,
  Friday digest, or spotlight. Asks which real job to run before ingest,
  social drafts, or posting. Does not invent campaigns.
---

# Marketing

Instagram, Facebook, spotlight, and the Friday partner digest. Scheduled work already exists. This desk only starts a job they pick.

## Open

If they only said “marketing”, ask and stop. Offer the jobs that are real that day:

- **Friday:** Instagram discovery is a **catalog** job (`pop-instagram-ingest`) — name Catalog if they want that. This desk: social drafts, partner digest, or both?
- **Sunday:** check ingest, Facebook scan, moderate + pipeline? Browser for Facebook if needed. Do **not** re-run a full Instagram catalog scan (Friday already did discovery).
- **Any day:** spotlight only if they want a post. Phrases **run today’s specials**, **run tomorrow’s specials**, or **run this post** → skill `pop-spotlight-specials` (locale per venue).
- **Any day:** reel crew only if they want a voiced reel tryout. Phrase **reel crew** → skill `pop-reel-crew`.

Do not invent posts, networks, or a daily cron.

## Then run the existing playbook

| They picked | Read |
|-------------|------|
| Friday Instagram / weekend discovery | Catalog desk → `pop-instagram-ingest` (rule `instagram-weekly`). Not Marketing. |
| Sunday pipeline | `pop-facebook-ingest` (optional), then `pop-content-pipeline`. Light IG catch-up only if Friday was thin. Rule: `facebook-groups-weekly`. |
| Friday social | `pop-social-weekly` |
| Friday partners | `pop-weekend-b2b-digest` |
| Run today’s / tomorrow’s specials, or this post | `pop-spotlight-specials` — dry-run, unique live IG card mats from the flyer, assign `es`/`en` per venue, confirm, then post. Do not recommit per event for card color. |
| Spotlight (specials + happening today) | `.cursor/rules/weekly-marketing-routine.mdc` — manual only, cap 10, not Reels; still use locale table when splitting |
| Reel crew / voiced reel | `pop-reel-crew` — producer, copy, ElevenCreative voice, review. Draft only until they confirm |

New events found while scanning still go through the catalog rules (`SEED_CREATED_AT`, opinion, images). Send what you drafted and ask them to confirm. Do not post or commit until they say so. Wait.

## Poster uploads

Ugly AI brush / paint-splash party-template flyers → Catalog skill
`pop-poster-style` (auto **one poster**). Chrome letters alone do not trigger
a restyle. Keep only the event title, DJ / billed-act name, and logos; strip
every other line of text. Logos exact; no cursive or italic; saturated
non–earth-tone fields that complement the flyer. Negative examples live in
that skill’s `dont-want/`.

## Analytics lean-in (do not invent campaigns)

GA (late 2026): home **“N things to do in Puerto Plata | POP Events”** titles lead page views; **google / organic** and **chatgpt.com / ai-assistant** are real acquisition. When Marketing advice touches catalog quality, push seeding toward titles/descriptions that feed those snippets — Catalog skill § “Organic + ChatGPT”, not new landing pages or keyword-stuffed social.
