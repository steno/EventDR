import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  isCatalogDisambiguationSentence,
  splitSpotlightDescriptionParts,
  stripCatalogDisambiguation,
  structureSpotlightCaptionBody,
} from "./spotlight-caption";

describe("stripCatalogDisambiguation", () => {
  it("drops trailing not-X / not-Y listing tails", () => {
    const raw =
      "Live music with Nick Levesque at Hard Rock Cafe Puerto Plata — Friday 18 December 2026 at 8:00 PM. No cover; free reservation WhatsApp +1 849-505-7778 · Instagram @hardrockcafepuertoplata. Downtown Hard Rock Friday set — not his Aura Thursday Cavalier Son on 10 Dic, not Sea Horse’s Saturday set on 12 Dic, and not Ultra Infinity’s Wednesday residency.";
    const cleaned = stripCatalogDisambiguation(raw);
    assert.match(cleaned, /Live music with Nick Levesque/);
    assert.doesNotMatch(cleaned, /not his Aura/);
    assert.doesNotMatch(cleaned, /Ultra Infinity/);
  });

  it("keeps a lone sentence that is not disambiguation", () => {
    assert.equal(
      stripCatalogDisambiguation("Karaoke every Tuesday from 8 PM."),
      "Karaoke every Tuesday from 8 PM.",
    );
  });
});

describe("isCatalogDisambiguationSentence", () => {
  it("does not treat No cover as disambiguation", () => {
    assert.equal(isCatalogDisambiguationSentence("No cover."), false);
  });
});

describe("structureSpotlightCaptionBody", () => {
  it("builds title, lead, and fact bullets for a Hard Rock night", () => {
    const caption = structureSpotlightCaptionBody(
      {
        title: "Hard Rock — Nick Levesque · The Cavalier Son · 18 Dic",
        time: "8:00 PM",
        place: "Hard Rock Cafe Puerto Plata",
        description:
          "Live music with Nick Levesque (The Cavalier Son) at Hard Rock Cafe Puerto Plata, Calle Duarte 7, El Batey Sosúa — Friday 18 December 2026 at 8:00 PM. No cover; free reservation WhatsApp +1 849-505-7778 · Instagram @hardrockcafepuertoplata. Downtown Hard Rock Friday set — not his Aura Thursday Cavalier Son on 10 Dic, not Sea Horse’s Saturday set on 12 Dic, and not Ultra Infinity’s Wednesday residency.",
      },
      "en",
    );
    assert.match(caption, /^Hard Rock — Nick Levesque/);
    assert.match(caption, /Live music with Nick Levesque/);
    assert.match(caption, /• Friday 18 December 2026 at 8:00 PM/);
    assert.doesNotMatch(caption, /• 8pm/);
    assert.match(caption, /• Hard Rock Cafe Puerto Plata/);
    assert.match(caption, /• @hardrockcafepuertoplata/);
    assert.match(caption, /\+1 849-505-7778/);
    assert.doesNotMatch(caption, /not his Aura/);
    assert.doesNotMatch(caption, /• ·/);
  });

  it("lists a multi-artist plus-lineup as bullets", () => {
    const caption = structureSpotlightCaptionBody(
      {
        title: "VOYVOY New Year's Eve — Randall · 31 Dic",
        time: "11:00 PM",
        place: "VOYVOY",
        description:
          "New Year's Eve at VOYVOY Cabarete with international DJ Randall, plus Mohikaa, Fabrizio Paolucci, Oscar Rodriguez, and Emilio Sanchez — Wednesday 31 December 2026, 11:00 PM–6:00 AM. Cover at the door. Bayfront NYE countdown — not Aura’s Younjosh Marley or Gatsby packages the same night, and not Hard Rock Café Puerto Plata’s Hits NYE. Instagram @voyvoybar · +1 809-571-0805.",
      },
      "en",
    );
    assert.match(caption, /Lineup:/);
    assert.match(caption, /• Mohikaa/);
    assert.match(caption, /• Emilio Sanchez/);
    assert.match(caption, /• @voyvoybar/);
    assert.doesNotMatch(caption, /Younjosh Marley/);
  });

  it("uses Cartel: for Spanish lineup headers", () => {
    const caption = structureSpotlightCaptionBody(
      {
        title: "La Ruta Navideña — Villalona × Chimbala · 17 Dic",
        time: "8:00 PM",
        place: "Plaza Parque Independencia",
        description:
          "La Ruta Navideña (Alcaldía de Puerto Plata) with Steffany Constanza, Fernando Villalona (El Mayimbe), and Chimbala — Thursday 17 December 2026 at 8:00 PM, Plaza Parque Independencia, Puerto Plata. Free municipal Christmas concert under “Los aguinaldos que nos unen.” Instagram @alcaldiaptopta. Downtown park Christmas bill — not Ambar Lounge Reggaeton La Residencia the same Thursday on Luis Ginebra, and not Hard Rock’s Nick Levesque set the next night in Sosúa.",
      },
      "es",
    );
    assert.match(caption, /Cartel:/);
    assert.match(caption, /• Steffany Constanza/);
    assert.match(caption, /• Chimbala/);
    assert.match(caption, /• @alcaldiaptopta/);
    assert.doesNotMatch(caption, /Ambar Lounge/);
  });

  it("falls back to title + time/place bullets without a description", () => {
    const caption = structureSpotlightCaptionBody(
      {
        title: "Viernes Locos",
        time: "11:00 PM",
        place: "Ground Zero",
      },
      "en",
    );
    assert.equal(
      caption,
      ["Viernes Locos", "", "• 11pm", "• Ground Zero"].join("\n"),
    );
  });
});

describe("splitSpotlightDescriptionParts", () => {
  it("extracts Instagram and phone from a trailing contact block", () => {
    const parts = splitSpotlightDescriptionParts(
      "Show at Aura. Instagram @auracabarete · +1 809-980-3789.",
    );
    assert.equal(parts.lead, "Show at Aura");
    assert.deepEqual(parts.contacts, ["@auracabarete", "+1 809-980-3789"]);
  });
});
