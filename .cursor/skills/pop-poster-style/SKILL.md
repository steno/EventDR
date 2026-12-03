---
name: pop-poster-style
description: >-
  Restyles an uploaded POP Events flyer into the editorial poster look: giant
  condensed type over gel-lit figures on a saturated full-bleed field. Use
  when the user says one poster, uploads an event poster to convert/restyle,
  or uploads a flyer that uses typical ugly AI brush / chrome / 3D party fonts
  (see dont-want/) — auto-run this skill without waiting for the code word.
---

# Poster style

Template: `template.jpg` in this folder (type across the figure, and type behind the figure). Logo for color intensity: `public/pop-home-logo.png`.

Negative examples (what we **do not** ship): `dont-want/` — brush titles, chrome 3D type, paint-splash price bars, cluttered neon party-template layouts.

Brand exemption examples (keep house style): `exempt-cbc/` — Cabarete Boxing Club Kids Class + Wednesday schedule.

This skill only makes the comps. Do not seed, replace a hero, or commit until they say **use it**.

## When to run (auto)

**one poster** — they say it in a new chat, with the flyer attached.

**Also auto-run** (no need for the code word) when they upload a flyer that already looks like the `dont-want/` set or typical party-template AI soup:

- Faux-hand **brush** / paint-stroke titles
- Chrome, bevel, glossy plastic, or heavy 3D extruded letters
- Neon glow / lens-flare club-template clutter
- Jagged brush or paint-splash bars behind prices
- Mixed script + block carnival font soup

If the upload matches that look, run this skill immediately as **one poster**. Do not ask whether to restyle first.

**Exception:** Cabarete Boxing Club schedule / class flyers (parchment field, palm corners, glove+palm logo, brush day banners) — see Typography exemption. Do not treat that house style as `dont-want/` auto-restyle bait.

## Code word flow

1. One comp only. Do not make a second.
2. Hue from this flyer. Full bleed. No white border. Saturated field — **not** muddy earth tones (see Background).
3. Giant event-name type may sit **across** the figures (template left) **or behind** them (template right). Both are valid. Prefer **behind** when silhouettes leave clear type windows or across would crush faces; otherwise across is fine. Do not forget the behind option.
4. Give the absolute path and open the file. Do not read the image back into the chat.
5. Stop. They look at it.
6. **use it** swaps that file onto the listing. Do not open the image again.
7. A white frame gets one rectangular crop. No pixel painting.

## Typography (required)

Giant event-name type must match the **geometric condensed look of the prototypes** in `template.jpg` — ultra-tight, blocky, industrial/display sans (left “IT GETS BET-TER”; right “TECHNO”). Straight axes, even stroke, hard corners — poster geometry, not lettering flourish.

**Never ship AI-generated-looking typography.** Ban soft 3D bevels, glossy plastic letters, bubbly script, warped carnival type, uneven AI kerning, faux-hand brush titles for the event name, chrome/metal extruded letters, and anything that reads as “generated font soup.” If the title looks like a random image-model default or like `dont-want/`, regenerate.

**No cursive. No italic.** No script, calligraphy, handwriting, brush lettering, italic, oblique, or slanted letterforms anywhere in generated type — not the event name, not venue/date/lineup/meta, not captions. Geometric **upright** sans only. The only script or stylized lettering allowed is when it is part of a **logo** pasted unchanged from the flyer.

**Exempt — Cabarete Boxing Club.** Their parchment / tropical schedule style (Kids Class brush banners, Wednesday/Miércoles class rows, glove+palm logo lockups, italic Spanish sublines) is **brand**, not AI party soup. Do **not** auto-run one-poster just because of those brush or italic lines. If they ask for a restyle of a CBC flyer anyway, cursive / italic / brush lettering matching that house style is allowed — keep the Cabarete Boxing Club logo exactly as on the source. Still strip prices and street address if present. This exemption is venue-specific (`cabarete-boxing-club-*`); it does not reopen cursive for nightlife party flyers.

**Straight date / meta boxes.** Date badges and similar info boxes must be **axis-aligned** — square or rectangular, level to the poster edges. No tilted stamps, skewed tickets, rotated calendar cards, or diamond-angled date blocks from the source flyer. Restyle that info as clean geometric upright type (and an optional flat rectangle) sitting straight on the field. (CBC exemption above still applies when keeping their schedule-row layout.)

Small meta type (venue, date, lineup) stays clean geometric upright sans too — tight tracking, high contrast.

## Strip from every poster (required)

Remove from the restyle — do **not** carry over:

- **Prices** — cover $, bottle/hookah $, ticket tiers, “$100 p/p”, pequeña/mediana dollar amounts, etc.
- **Address / location directions** — street, barrio pin lines, “Puente de…”, Villa Isabela-style address strips, map-pin footer rows
- Phone numbers
- Calendar / clock / pin **icons** and other UI chrome

Keep venue **name** and date as clean small type when useful. Free-entry wording (NO COVER / ENTRADA GRATIS) may stay if it is status, not a dollar price. Do not invent prices or addresses the flyer never had.

## Logos (required)

If logos exist on the flyer, **include them exactly as is.** Paste / composite the real logo artwork from the source — same shape, colors, and letterforms. Do **not** redraw, restyle, retypeset, recolor, italicize, or “improve” logos. Do not invent new brands.

Carry clear brand marks: act/label logos, billed group wordmarks, venue marks, sponsor marks, ticket-platform marks, tourism/destination logos that already read cleanly. Skip tiny unreadable footer seal piles, QR codes, and generic decorative suns/waves unless they ask or those marks are the theme. If unsure whether a mark is “decent,” keep it when it is large and sharp on the source; drop it when it is a muddy footer strip.

## Background

**Solid color or simple matching gradient only.** The field behind the figures is a flat saturated color, or a smooth graphic gradient in that same hue family (two close tones, soft blend). That is the whole background.

**Colors are fine — make them pop.** Pull hue from the uploaded poster. Complement the flyer’s palette with expert color theory so the cutouts and type hit max contrast and energy (complementary or strong analogous accents for type vs field). Venue brand colors win when they are strong and distinct on the flyer.

**Avoid earth tones** for the field — no muddy brown, taupe, olive drab, sand, terracotta wash, or dull cream-beige “editorial” mats. Especially for comps headed to **IG / spotlight**: saturated mid-to-high chroma only. Neon club blues/reds/golds from the source are fine; do not mute them into earth.

**Never AI-generate a photographic background.** Do not invent or regenerate skies, sunsets, beaches, water, rooms, stages, cityscapes, atmospheric photo fills, cloud textures, or any scene that looks like a photo plate. Those are banned even when the source flyer is a beach/sunset scene. Drop the flyer's photo backdrop; put the people (and kept logos) on the solid/gradient field.

Same intensity means a saturated, mid-to-high lightness field, the strength of the template pink and violet or of the saturated bands in the POP logo. Do not use the muted slate behind the logo, a pastel, or black. Leave off calendar/clock/pin icons and decorative script marks. Theme props from the flyer (Christmas gifts, ornaments, etc.) belong on the field as cutouts — see **Props / vibe objects** below — not as a photographic holiday backdrop.

### Palette diversity (required)

Different venues on the same night (or comps shown in the same chat / same rail batch) must **not** share the same field + type pairing. Blue field + acid-yellow name is one option for a cool flyer — not the default cool formula.

Before locking colors, check comps already shipped or pending in this session and any other restyle for the same event date. If another poster already owns a hue family (e.g. electric blue + yellow), pick a clearly different saturated field that still fits the source tone family — teal, cyan, violet, magenta, emerald, crimson, amber, etc. — and vary the type color too (white, cream, or a darker shade of the field, not automatic acid yellow).

Same source temperature is fine (two cool flyers can both stay cool); identical palette twins are not.

**Cutouts on the field.** Soften figure edges into the solid/gradient (light feather) so they sit on the color — that is the only “fade.” Do not keep a strip of photo sky or beach under the type “for atmosphere.”

Type stays high contrast against that field. Use acid yellow only when it still reads **and** that pairing is not already used by another same-batch / same-night poster. Otherwise use white, cream, or a darker shade of the field hue.

## Edge

should never have white border.

Full bleed. The color goes to the edge of a square-cornered rectangle. No white margin, no pale frame, no rounded card sitting on white. The white around the two cards in `template.jpg` is the reference screenshot, not part of the poster.

If a comp comes back with a white or pale frame, remove it before showing the file. Crop the matte and fill the corner pixels with the neighboring field color.

## What to keep

Read the flyer.

**People / photos — keep them all as cutouts.** Every billed person or group cutout on the flyer should appear in the comp, restyled as gel-lit editorial photos (cool rim + warm key, high contrast) isolated on the solid/gradient field. Preserve group identity (who stands with whom). Do **not** collapse a multi-artist flyer into a single portrait. Only drop a face if it is unreadable or tiny background filler, not a billed act. Do **not** paste rectangular photo plates, vignettes, or mini scene cards (beach + sky still attached) onto the field — mask to the people/props only.

**Props / vibe objects — keep by default.** If the flyer’s theme rides on objects (Christmas gifts, gold baubles, evergreen sprigs, instruments, bottles, sports gear, etc.), carry a **sparse** set of those as cutouts on the field so the event still reads. Default for Christmas / Navidad / bazar navideño flyers: a few ornaments or evergreen accents near the top **and** a small gift cluster at the bottom — not a full holiday-card canopy or gift wall. People + giant type stay the hero; props frame them. Do not invent props the flyer never showed. Drop only pure UI chrome (calendar/clock/pin icons) and muddy filler doodles. If they ask for more/less vibe after the first comp, tweak density — do not ship a people-only flat field when the source was clearly themed.

**Logos** — see **Logos (required)** above. Always unchanged.

The giant type is the event name only — across the figures **or** behind them (both valid; see Typography). Small type is the venue, the date, and the lineup — **not** prices or street address.

Do not copy the faces in `template.jpg`. Portraits come from this flyer.

The original flyer stays the source of truth. Generated small type is easy to get wrong. Read the comp before showing it. If a name, logo, or the date is wrong — or billed people, theme props, or logos from the flyer are missing — regenerate. If prices, address lines, cursive, or italic slipped in — regenerate.

## Two comps

Portrait, 3:4. Pass `template.jpg` and the uploaded flyer as references.

1. Field in an allowed hue. Event name in huge condensed type straight across the figures, as on the left of the template.
2. Same or a second allowed hue. Event name in huge type behind the figures, as on the right of the template — only when the type stays readable and the people still land. Full bleed, square corners.

For **one poster**, ship a single stack — across **or** behind — whichever is the stronger read for this flyer (three-up silhouettes and pointing props often favor **behind**). Still include **all** billed people, theme props, and unchanged logos in that single comp.

## After

Tell them the absolute path and open the file. Chat preview is not enough. Stop for their review. Ask only if they want a tweak (prop density / Christmas vibe, logo set, second person emphasis, sponsor line) — do not offer a second full comp unless they ask.
