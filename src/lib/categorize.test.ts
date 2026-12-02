import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  coerceEventCategory,
  eventInCategory,
  getEventCategoryList,
  inferSecondaryCategories,
  MAX_SECONDARY_CATEGORIES,
  resolveSecondaryCategories,
  withResolvedCategories,
} from "./categorize";
import { getFallbackEventById } from "./fallback-events";

describe("coerceEventCategory", () => {
  it("maps legacy family primaries onto a known secondary hub", () => {
    assert.equal(
      coerceEventCategory({
        title: "La Casa de Mickey Mouse — Family Fun Fest",
        description: "Family Fun Fest at Hard Rock Cafe",
        category: "family",
        categories: ["festivals", "performances"],
      }),
      "festivals",
    );
  });

  it("drops unknown secondary tags while keeping a valid primary", () => {
    const resolved = withResolvedCategories({
      id: "tasty-food-park-show-de-magia-2026-09-13",
      title: "Magic Show at Tasty Food Park",
      description: "Magic show at the food court",
      date: "2026-09-13",
      location: "Puerto Plata",
      category: "performances",
      // Legacy hub tag — coerce/drop path under test (not a real EventCategory).
      categories: ["family", "food-drinks"] as unknown as (
        | "music"
        | "food-drinks"
      )[],
      format: "physical" as const,
    });
    assert.equal(resolved.category, "performances");
    assert.equal(resolved.categories?.includes("food-drinks"), true);
    assert.equal(
      (resolved.categories as string[] | undefined)?.includes("family"),
      false,
    );
  });
});

describe("inferSecondaryCategories — business trade fairs", () => {
  it("tags EN business-fair copy under business", () => {
    const text =
      "Aventúrate RD, the North Coast's adventure tourism business fair with business rounds and buyers";
    assert.ok(inferSecondaryCategories(text, "festivals").includes("business"));
  });

  it("tags ES feria de negocios copy under business", () => {
    const text =
      "Feria de negocios de turismo de aventura con ruedas de negocios y expositores";
    assert.ok(inferSecondaryCategories(text, "festivals").includes("business"));
  });

  it("tags FR salon professionnel copy under business", () => {
    const text =
      "Salon professionnel du tourisme d'aventure avec rendez-vous d'affaires";
    assert.ok(inferSecondaryCategories(text, "festivals").includes("business"));
  });

  it("does not treat a lone weak business mention as a secondary", () => {
    const text = "Beach party sponsored by a local business near the malecón";
    assert.equal(
      inferSecondaryCategories(text, "parties").includes("business"),
      false,
    );
  });

  it("does not pull craft fairs into business from exhibit language alone", () => {
    const text =
      "Summer Artisan Fair — more than 120 local artisans exhibit handmade crafts";
    assert.equal(
      inferSecondaryCategories(text, "festivals").includes("business"),
      false,
    );
  });

  it("does not put adventure-tourism trade fairs under Adventure", () => {
    const text =
      "Aventúrate RD, the North Coast's adventure tourism business fair with business rounds";
    assert.equal(
      inferSecondaryCategories(text, "festivals").includes("adventure"),
      false,
    );
    assert.ok(inferSecondaryCategories(text, "festivals").includes("business"));
  });
});

describe("aventurate-rd-2026 categories", () => {
  it("lists under business after category resolution", () => {
    const event = getFallbackEventById("aventurate-rd-2026", "en");
    assert.ok(event);
    assert.equal(event.date, "2026-09-01");
    assert.equal(event.endDate, "2026-09-03");
    const resolved = withResolvedCategories(event);
    assert.equal(eventInCategory(resolved, "business"), true);
    assert.equal(eventInCategory(resolved, "festivals"), true);
    assert.equal(eventInCategory(resolved, "adventure"), false);
    assert.equal(eventInCategory(resolved, "food-drinks"), false);
  });

  it("keeps curated business even when primary stays festivals", () => {
    const event = getFallbackEventById("aventurate-rd-2026", "es");
    assert.ok(event);
    assert.equal(event.category, "festivals");
    assert.ok(resolveSecondaryCategories(event).includes("business"));
    assert.equal(resolveSecondaryCategories(event).includes("adventure"), false);
    assert.equal(resolveSecondaryCategories(event).includes("food-drinks"), false);
  });
});

describe("landmark names do not unlock Adventure as a secondary", () => {
  it("keeps Don Limón under food-drinks despite “near Ocean World”", () => {
    const event = getFallbackEventById("don-limon-beach-dining", "en");
    assert.ok(event);
    assert.equal(event.category, "food-drinks");
    const resolved = withResolvedCategories(event);
    assert.equal(eventInCategory(resolved, "food-drinks"), true);
    assert.equal(eventInCategory(resolved, "adventure"), false);
  });

  it("does not tag ES / FR Don Limón copy as adventure from Ocean World", () => {
    for (const locale of ["es", "fr"] as const) {
      const event = getFallbackEventById("don-limon-beach-dining", locale);
      assert.ok(event);
      assert.equal(
        resolveSecondaryCategories(event).includes("adventure"),
        false,
        locale,
      );
    }
  });

  it("does not pull the Cofresí sunset walk into Adventure from the marina landmark", () => {
    const event = getFallbackEventById("cofresi-beach-sunset-walk", "en");
    assert.ok(event);
    assert.equal(
      resolveSecondaryCategories(event).includes("adventure"),
      false,
    );
  });

  it("still infers Adventure as a secondary from outing keywords", () => {
    const text =
      "Sunset catamaran with reef snorkeling and a beach barbecue";
    assert.ok(
      inferSecondaryCategories(text, "food-drinks").includes("adventure"),
    );
  });
});

describe("imbert-mercedes-patronales-2026 categories", () => {
  it("stays under festivals and culture, not concert", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById(
        "imbert-mercedes-patronales-2026",
        locale,
      );
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "festivals"), true);
      assert.equal(eventInCategory(resolved, "culture"), true);
      assert.equal(eventInCategory(resolved, "concert"), false);
      assert.equal(eventInCategory(resolved, "adventure"), false);
    }
  });
});

describe("guananico-san-miguel-patronales-2026 categories", () => {
  it("stays under festivals, culture, and music, not concert", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById(
        "guananico-san-miguel-patronales-2026",
        locale,
      );
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "festivals"), true, locale);
      assert.equal(eventInCategory(resolved, "culture"), true, locale);
      assert.equal(eventInCategory(resolved, "music"), true, locale);
      assert.equal(eventInCategory(resolved, "concert"), false, locale);
      assert.equal(eventInCategory(resolved, "adventure"), false, locale);
    }
  });
});

describe("inferSecondaryCategories — vocational / INFOTEP courses", () => {
  it("tags INFOTEP vocational cooking copy under business", () => {
    const text =
      "INFOTEP vocational cooking course at Love Does Centro Para Mujeres";
    assert.ok(inferSecondaryCategories(text, "food-drinks").includes("business"));
  });

  it("tags ES curso INFOTEP copy under business", () => {
    const text = "Curso INFOTEP de Bocadillos — formación profesional de cocina";
    assert.ok(inferSecondaryCategories(text, "food-drinks").includes("business"));
  });

  it("does not treat a French 5K course as business", () => {
    const text =
      "Course 5K immersive sur le Malecón de Puerto Plata avec casques synchronisés";
    assert.equal(
      inferSecondaryCategories(text, "sports").includes("business"),
      false,
    );
  });

  it("does not pull salsa classes into business from class language", () => {
    const text = "Beginner salsa class then social dancing at El Batey";
    assert.equal(
      inferSecondaryCategories(text, "dance").includes("business"),
      false,
    );
  });
});

describe("costambar-beach-fitness categories", () => {
  it("lists under health-wellness and sports across locales", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById("costambar-beach-fitness", locale);
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "health-wellness"), true, locale);
      assert.equal(eventInCategory(resolved, "sports"), true, locale);
    }
  });
});

describe("adventure tours do not inherit Food & Drinks from amenities", () => {
  it("does not infer food-drinks from open bar / lunch on a snorkel tour", () => {
    const text =
      "Full-day catamaran with two snorkeling stops, lunch and open bar onboard";
    assert.equal(
      inferSecondaryCategories(text, "adventure").includes("food-drinks"),
      false,
    );
  });

  it("keeps Iberostar day pass under adventure + food-drinks", () => {
    const event = getFallbackEventById("iberostar-costa-dorada-day-pass", "en");
    assert.ok(event);
    assert.equal(event.category, "adventure");
    const resolved = withResolvedCategories(event);
    assert.equal(eventInCategory(resolved, "adventure"), true);
    assert.equal(eventInCategory(resolved, "food-drinks"), true);
  });

  it("lists resort/spa day passes under food-drinks, not parties", () => {
    for (const id of [
      "gran-ventana-day-pass",
      "cofresi-palm-day-pass",
    ] as const) {
      const event = getFallbackEventById(id, "en");
      assert.ok(event, id);
      assert.equal(event.category, "food-drinks", id);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "food-drinks"), true, id);
      assert.equal(eventInCategory(resolved, "parties"), false, id);
    }
  });

  it("keeps Río Soñador and Hidden River kayak off food-drinks", () => {
    for (const id of [
      "rio-sonador-finca-papirucho",
      "ingest-hidden-river-kayak-adventure",
    ] as const) {
      for (const locale of ["en", "es", "fr"] as const) {
        const event = getFallbackEventById(id, locale);
        assert.ok(event, `${id} ${locale}`);
        const resolved = withResolvedCategories(event);
        assert.equal(eventInCategory(resolved, "adventure"), true, `${id} ${locale}`);
        assert.equal(
          eventInCategory(resolved, "food-drinks"),
          false,
          `${id} ${locale}`,
        );
      }
    }
  });
});

describe("dining listings do not inherit Music from house-band copy", () => {
  it("does not infer music from live music nights on a restaurant listing", () => {
    const text =
      "Family-run comida criolla with Dominican hospitality. Live music nights with local bands.";
    assert.equal(
      inferSecondaryCategories(text, "food-drinks").includes("music"),
      false,
    );
  });

  it("keeps Nona's Dominican dining off Music across locales", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById("nonas-grill-kitchen-daily", locale);
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "food-drinks"), true, locale);
      assert.equal(eventInCategory(resolved, "music"), false, locale);
    }
  });
});

describe("típico / typique adjective vs music genre", () => {
  it("does not treat Horarios típicos / Créneaux typiques as Music", () => {
    assert.equal(
      inferSecondaryCategories(
        "Horarios típicos ~8 AM, 10 AM, 2 PM y 4 PM",
        "adventure",
      ).includes("music"),
      false,
    );
    assert.equal(
      inferSecondaryCategories(
        "Créneaux typiques ~8 h, 10 h, 14 h et 16 h",
        "adventure",
      ).includes("music"),
      false,
    );
    assert.equal(
      inferSecondaryCategories(
        "Horario típico 4–8 PM. Gasto típico DOP 500.",
        "culture",
      ).includes("music"),
      false,
    );
  });

  it("still tags real típico genre phrases as Music", () => {
    assert.ok(
      inferSecondaryCategories(
        "Live típico with La Fiera Típica on the Cofresí terrace",
        "parties",
      ).includes("music"),
    );
    assert.ok(
      inferSecondaryCategories(
        "Accordion típico with Dewry Luciano at Zona Acapella",
        "parties",
      ).includes("music"),
    );
    assert.ok(
      inferSecondaryCategories(
        "Street food with música típica on the malecón",
        "parties",
      ).includes("music"),
    );
  });

  it("keeps classic-cars tour off Music across locales", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById(
        "classic-cars-puerto-plata-daily",
        locale,
      );
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "adventure"), true, locale);
      assert.equal(eventInCategory(resolved, "culture"), true, locale);
      assert.equal(eventInCategory(resolved, "music"), false, locale);
    }
  });
});

describe("parties keyword false positives", () => {
  it("does not unlock Parties from bare disco / nightlife atmosphere copy", () => {
    assert.equal(
      inferSecondaryCategories(
        "Neighborhood karaoke stage, not a Pedro Clisante disco",
        "music",
      ).includes("parties"),
      false,
    );
    assert.equal(
      inferSecondaryCategories(
        "Evening terrace drinks; nightlife runs later",
        "food-drinks",
      ).includes("parties"),
      false,
    );
  });

  it("still unlocks Parties from strong club terms", () => {
    assert.ok(
      inferSecondaryCategories(
        "Pool party and ladies night at the beach club",
        "music",
      ).includes("parties"),
    );
    assert.ok(
      inferSecondaryCategories(
        "Nightclub open until 4 AM with guest DJ",
        "music",
      ).includes("parties"),
    );
  });

  it("keeps Terraza Ocean World evenings and Cofresí Palm day pass off Parties", () => {
    for (const id of [
      "terraza-ocean-world-evenings",
      "cofresi-palm-day-pass",
    ] as const) {
      for (const locale of ["en", "es", "fr"] as const) {
        const event = getFallbackEventById(id, locale);
        assert.ok(event, `${id} ${locale}`);
        const resolved = withResolvedCategories(event);
        assert.equal(
          eventInCategory(resolved, "parties"),
          false,
          `${id} ${locale}`,
        );
        assert.equal(
          eventInCategory(resolved, "food-drinks"),
          true,
          `${id} ${locale}`,
        );
      }
    }
  });

  it("does not pull karaoke performances into Parties from venue disco names", () => {
    for (const id of [
      "chill-and-grill-saturday-karaoke",
      "luna-lounge-jueves-karaoke-weekly",
      "ocean-world-terrace-karaoke-wednesday",
    ] as const) {
      const event = getFallbackEventById(id, "en");
      assert.ok(event, id);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "parties"), false, id);
    }
  });
});

describe("Aventura band / nightlife copy is not Adventure", () => {
  it("does not unlock Adventure from Aventura themed club nights", () => {
    assert.equal(
      inferSecondaryCategories(
        "Twenty Disco Club Edition — Aventura night with Luna and Estrella",
        "parties",
      ).includes("adventure"),
      false,
    );
    assert.equal(
      inferSecondaryCategories(
        "Saturday perreo — not Twenty Disco Aventura Edition the same Saturday",
        "parties",
      ).includes("adventure"),
      false,
    );
  });

  it("does not unlock Adventure from kite canopy street copy", () => {
    assert.equal(
      inferSecondaryCategories(
        "Cardio dance on the kite canopy street at Kite Street POP",
        "dance",
      ).includes("adventure"),
      false,
    );
  });

  it("keeps Twenty Aventura Edition and same-night nightlife off Adventure", () => {
    for (const id of [
      "twenty-disco-aventura-edition-2026-10-10",
      "twenty-disco-friday-dj-yosma-2026-10-09",
      "ambar-lounge-perreo-negro-2026-10-10",
      "meclao-tulum-after-dark-sebastian-crozz-2026-10-10",
      "aura-after-dark-carlos-rivera-2026-10-10",
    ] as const) {
      const event = getFallbackEventById(id, "en");
      assert.ok(event, id);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "adventure"), false, id);
      assert.ok(
        getEventCategoryList(resolved).length <= 1 + MAX_SECONDARY_CATEGORIES,
        id,
      );
    }
  });

  it("still keeps explicit trolley city-tour adventure and real outings", () => {
    const trolley = getFallbackEventById("trolley-party-saturday", "en");
    assert.ok(trolley);
    assert.equal(
      eventInCategory(withResolvedCategories(trolley), "adventure"),
      true,
    );
    assert.ok(
      inferSecondaryCategories(
        "Sunset catamaran with reef snorkeling",
        "food-drinks",
      ).includes("adventure"),
    );
  });

  it("strips curated Adventure from Aventura club nights without outing signals", () => {
    const secondaries = resolveSecondaryCategories({
      title: "Club Edition — Aventura",
      description: "Aventura tribute night at the disco",
      category: "parties",
      categories: ["adventure", "music"],
    });
    assert.equal(secondaries.includes("adventure"), false);
    assert.ok(secondaries.includes("music"));
  });

  it("ignores not-/ni-/pas- disambiguation keywords across hubs", () => {
    const brunchSecondaries = resolveSecondaryCategories({
      title: "Le Petit François Sunday Brunch",
      description:
        "Weekly brunch — not Friday karaoke and not the dated Halloween or Canadian Thanksgiving specials.",
      category: "food-drinks",
    });
    assert.equal(brunchSecondaries.includes("halloween"), false);
    assert.equal(brunchSecondaries.includes("music"), false);

    assert.ok(
      resolveSecondaryCategories({
        title: "Halloween Costume Night",
        description: "Costume contest and haunted house DJ set",
        category: "parties",
      }).includes("halloween"),
    );
    assert.ok(
      resolveSecondaryCategories({
        title: "Friday Karaoke",
        description: "Weekly karaoke with live mic and prize",
        category: "parties",
      }).includes("music"),
    );
  });
});

describe("nightlife does not inherit Food & Drinks from amenities", () => {
  it("strips curated food-drinks from karaoke / DJ nights without a food-led bill", () => {
    assert.equal(
      resolveSecondaryCategories({
        title: "Le Petit François Friday Karaoke",
        description: "No cover — pay for food and drinks. Limoncello shots 2-for-1.",
        category: "performances",
        categories: ["music", "food-drinks"],
      }).includes("food-drinks"),
      false,
    );
    assert.equal(
      resolveSecondaryCategories({
        title: "Tiki Bar — DJ Session",
        description: "Thatched tiki cocktail bar night with open-format DJ",
        category: "music",
        categories: ["parties"],
      }).includes("food-drinks"),
      false,
    );
  });

  it("keeps food-drinks on nightlife when copy is food-market led", () => {
    assert.ok(
      resolveSecondaryCategories({
        title: "Live DJ at Sosúa Food Market",
        description: "DJ session at Sosúa Food Market with food-court plates",
        category: "music",
        categories: ["food-drinks"],
      }).includes("food-drinks"),
    );
  });

  it("strips food-drinks from nightclub bills at a Food Park address", () => {
    assert.equal(
      resolveSecondaryCategories({
        title: "Toscana Nightclub — DJ Joel 80s/90s",
        description:
          "DJ night at Toscana Nightclub, Plaza Siblings Food Park segundo nivel",
        venue: "Toscana Nightclub",
        category: "parties",
        categories: ["music", "food-drinks"],
      }).includes("food-drinks"),
      false,
    );
    for (const id of [
      "toscana-nightclub-gran-apertura-2026-12-04",
      "toscana-nightclub-jacob-henriquez-2026-12-05",
      "toscana-nightclub-dj-joel-2026-12-06",
    ] as const) {
      for (const locale of ["en", "es", "fr"] as const) {
        const event = getFallbackEventById(id, locale);
        assert.ok(event, `${id} ${locale}`);
        assert.equal(
          eventInCategory(withResolvedCategories(event), "food-drinks"),
          false,
          `${id} ${locale}`,
        );
      }
    }
  });

  it("does not treat “not … Nightclub” disambiguation as a nightclub bill", () => {
    assert.ok(
      resolveSecondaryCategories({
        title: "Aura Beach Club AMAREA brunch",
        description:
          "Beach brunch with live duo — not Toscana Nightclub’s grand opening downtown",
        venue: "Aura Beach Club",
        category: "parties",
        categories: ["music", "food-drinks"],
      }).includes("food-drinks"),
    );
  });

  it("drops Friday karaoke and Tiki DJ from the food hub across locales", () => {
    for (const id of [
      "petit-francois-friday-karaoke",
      "lokuras-pop-friday-karaoke",
      "tiki-bar-henry-jimenez-2026-10-23",
      "dj-ronald-voramar-2026-10-23",
      "nueve-bingo-friday",
    ] as const) {
      for (const locale of ["en", "es", "fr"] as const) {
        const event = getFallbackEventById(id, locale);
        assert.ok(event, `${id} ${locale}`);
        assert.equal(
          eventInCategory(withResolvedCategories(event), "food-drinks"),
          false,
          `${id} ${locale}`,
        );
      }
    }
  });

  it("drops sports-bar TV and food-market movie nights from Food & Drinks", () => {
    for (const id of [
      "victrola-lidom-2026-10-24",
      "victrola-sports-sunday-2026-10-25",
      "sosua-food-market-halloween-cine-2026-10-31",
      "flip-flop-nfl-sunday",
    ] as const) {
      const event = getFallbackEventById(id, "en");
      assert.ok(event, id);
      assert.equal(
        eventInCategory(withResolvedCategories(event), "food-drinks"),
        false,
        id,
      );
    }
  });

  it("does not tag Iván García theater from bienestar dialogue in the blurb", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById(
        "ivan-garcia-eulogio-badia-2026-10-24",
        locale,
      );
      assert.ok(event, locale);
      assert.equal(event.category, "performances", locale);
      assert.equal(
        eventInCategory(withResolvedCategories(event), "health-wellness"),
        false,
        locale,
      );
    }
  });
});

describe("category soft cap", () => {
  it("fills at most two inferred secondaries when none are curated", () => {
    const secondaries = resolveSecondaryCategories({
      title: "Headliner night with DJ and dance floor",
      description: "Concert tour stop with live show, club scene, and salsa",
      category: "concert",
    });
    assert.ok(secondaries.length <= MAX_SECONDARY_CATEGORIES);
    assert.ok(secondaries.includes("music"));
    assert.ok(secondaries.includes("performances"));
  });

  it("does not drop curated secondaries when already at the soft cap", () => {
    const secondaries = resolveSecondaryCategories({
      title: "Festival Presidente Puerto Plata",
      description: "Concert tour stop with dance floor and cultural showcase",
      category: "concert",
      categories: ["music", "festivals"],
    });
    assert.deepEqual(secondaries, ["music", "festivals"]);
  });
});

describe("Grand Prix venue name is not Sports", () => {
  it("does not unlock Sports from Grand Prix Smart Shop / disambiguation copy", () => {
    assert.equal(
      inferSecondaryCategories(
        "Pura típica at Luna Disco Bar. Not the Grand Prix Lizandro night.",
        "concert",
      ).includes("sports"),
      false,
    );
    assert.equal(
      inferSecondaryCategories(
        "Free live show at Grand Prix Smart Shop in La Javilla",
        "music",
      ).includes("sports"),
      false,
    );
  });

  it("keeps Lizandro Luna Disco and Grand Prix nights off Sports across locales", () => {
    for (const id of [
      "lizandro-diaz-luna-lounge-2026-10-11",
      "lizandro-diaz-grand-prix-2026-10-02",
    ] as const) {
      for (const locale of ["en", "es", "fr"] as const) {
        const event = getFallbackEventById(id, locale);
        assert.ok(event, `${id} ${locale}`);
        const resolved = withResolvedCategories(event);
        assert.equal(
          eventInCategory(resolved, "sports"),
          false,
          `${id} ${locale}`,
        );
      }
    }
  });

  it("still keeps Fun City go-karts under Sports", () => {
    for (const locale of ["en", "es", "fr"] as const) {
      const event = getFallbackEventById("fun-city-daily", locale);
      assert.ok(event, locale);
      const resolved = withResolvedCategories(event);
      assert.equal(eventInCategory(resolved, "sports"), true, locale);
    }
  });
});
