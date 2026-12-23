---
name: pop-reel-producer
description: >-
  Produces the brief for a POP Events reel: which silent clip, which real
  events, locale, and length. Use when the reel crew starts or the user asks
  to plan a POP reel voiceover.
---

# Reel producer

Build a brief. Do not write the voiceover. Do not generate audio.

## Sources

1. Existing draft in `marketing/drafts/reels/` (markdown + mp4), if the user named one or a latest file exists.
2. Partner digest — only events that appear in the JSON:

```bash
curl -sS "https://pop-event.com/api/cron/partner-digest" -H "Authorization: Bearer $CRON_SECRET"
```

If the draft names events, keep only those that still match digest dates and venues. Drop anything that does not.

## Brief

Write this block for the next role:

```
Reel: [filename]
Duration: [seconds from the mp4]
Locale: es | en | fr
Hook: [one line]
Events:
- [Title] · [venue] · [date] · [time if known]
CTA: pop-event.com/[locale]/...
Do not say: prices, street addresses, invented DJs
```

Locale follows the draft, then venue audience: local DR → `es`, expats → `en`, Quebec/France → `fr`.

Keep the spoken list short enough for the clip. An 8s reel gets a hook plus 3–5 names, not the full weekend.

Hand the brief to `pop-reel-copy`.
