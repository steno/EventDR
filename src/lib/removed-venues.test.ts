import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  canonicalizeVenueSlug,
  filterRemovedVenues,
  isRemovedVenueSlug,
  REMOVED_VENUE_PATH_REDIRECTS,
  REMOVED_VENUE_SLUGS,
  resolveRemovedVenuePathRedirect,
  resolveVenueSlugRedirect,
} from "./removed-venues";

describe("removed venues", () => {
  it("lists the empty and out-of-scope stubs that are safe to dump", () => {
    assert.deepEqual(
      [...REMOVED_VENUE_SLUGS].sort(),
      [
        "cabarete-bay",
        "cabarete-beach",
        "cabarete-surf-school",
        "cacique-moncion",
        "cafe-del-mar",
        "caleton-beach-club",
        "casa-tuva-playa-dorada",
        "cheers-bar-sosua",
        "cowork-cabarete",
        "freestyle-catamaran",
        "grecialand",
        "luna-lounge-lcb",
        "paella-pop-green-one",
        "parque-de-beisbol-jose-briceno",
        "rafaella-s-studio",
      ],
    );
  });

  it("dumps Caleton Beach Club (Cap Cana, outside North Coast)", () => {
    assert.equal(isRemovedVenueSlug("caleton-beach-club"), true);
  });

  it("dumps the truncated Grecialand ingest stub (canonical is grecialandia)", () => {
    assert.equal(isRemovedVenueSlug("grecialand"), true);
    assert.equal(isRemovedVenueSlug("grecialandia"), false);
  });

  it("dumps the extra Casa Tuvà slug and keeps casa-tuva-cabarete", () => {
    assert.equal(isRemovedVenueSlug("casa-tuva-playa-dorada"), true);
    assert.equal(isRemovedVenueSlug("casa-tuva-cabarete"), false);
    assert.equal(
      resolveVenueSlugRedirect("casa-tuva-playa-dorada"),
      "casa-tuva-cabarete",
    );
    assert.equal(
      canonicalizeVenueSlug("casa-tuva-playa-dorada"),
      "casa-tuva-cabarete",
    );
  });

  it("dumps the Parque de Béisbol José Briceño ingest stub", () => {
    assert.equal(isRemovedVenueSlug("parque-de-beisbol-jose-briceno"), true);
    assert.equal(
      resolveVenueSlugRedirect("parque-de-beisbol-jose-briceno"),
      "parque-jose-briceno",
    );
    assert.equal(
      canonicalizeVenueSlug("parque-de-beisbol-jose-briceno"),
      "parque-jose-briceno",
    );
    assert.equal(isRemovedVenueSlug("parque-jose-briceno"), false);
  });

  it("filters dumped slugs from venue lists", () => {
    const kept = filterRemovedVenues([
      { slug: "lax-cabarete" },
      { slug: "cafe-del-mar" },
      { slug: "caleton-beach-club" },
      { slug: "grecialand" },
      { slug: "parque-de-beisbol-jose-briceno" },
    ]);
    assert.deepEqual(
      kept.map((venue) => venue.slug),
      ["lax-cabarete"],
    );
  });

  it("301s GSC soft-404 area venues to city hubs", () => {
    assert.equal(
      resolveRemovedVenuePathRedirect("cabarete-beach"),
      "/city/cabarete",
    );
    assert.equal(
      resolveRemovedVenuePathRedirect("caleton-beach-club"),
      "/city/cabarete",
    );
    for (const [slug, path] of Object.entries(REMOVED_VENUE_PATH_REDIRECTS)) {
      assert.ok(REMOVED_VENUE_SLUGS.has(slug), slug);
      assert.ok(path.startsWith("/city/") || path.startsWith("/venue/"), path);
    }
  });
});
