import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EVENT_PATH_REDIRECTS,
  resolveEventPathRedirect,
} from "./removed-seeds";

describe("EVENT_PATH_REDIRECTS (GSC soft 404s)", () => {
  it("maps renamed Nueve and Disney cruise nights to live ids", () => {
    assert.equal(
      resolveEventPathRedirect("nueve-80s-90s-por-siempre-2026-10-10"),
      "/event/nueve-80s-90s-por-siempre-2026-10-24",
    );
    assert.equal(
      resolveEventPathRedirect("disney-dream-taino-bay-2026-10-08"),
      "/event/disney-dream-taino-bay-2026-10-06",
    );
  });

  it("sends ended Colibrí karaoke series to the venue hub", () => {
    assert.equal(
      resolveEventPathRedirect("el-colibri-karaoke-battle-2026"),
      "/venue/el-colibri-hotel",
    );
  });

  it("sends removed Super Mega Urban Fest to Anfiteatro", () => {
    assert.equal(
      resolveEventPathRedirect("super-mega-urban-fest-2026-11-04"),
      "/venue/anfiteatro-la-puntilla",
    );
  });

  it("sends cancelled Van Avakian at Drifter to the venue", () => {
    assert.equal(
      resolveEventPathRedirect("van-avakian-drifter-2026-11-07"),
      "/venue/drifter-cabarete",
    );
  });

  it("sends removed INFOTEP Bocadillos course to Love Does", () => {
    assert.equal(
      resolveEventPathRedirect("love-does-bocadillos-course-2026"),
      "/venue/love-does-sosua",
    );
  });

  it("sends removed Spot Land Fit Fusion to Spot Land", () => {
    assert.equal(
      resolveEventPathRedirect(
        "spotland-fit-fusion-night-volumen-2-2026-11-18",
      ),
      "/venue/spotland-puerto-plata",
    );
  });

  it("sends removed Mecla'o weekly live nights to the venue", () => {
    assert.equal(
      resolveEventPathRedirect("meclao-rooftop-live-nights"),
      "/venue/meclao-rooftop",
    );
  });

  it("keeps every redirect path locale-free and absolute within the app", () => {
    for (const [id, path] of Object.entries(EVENT_PATH_REDIRECTS)) {
      assert.ok(path.startsWith("/"), `${id} → ${path}`);
      assert.doesNotMatch(path, /^\/(en|es|fr)\//, `${id} → ${path}`);
    }
  });
});
