import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { getAppVersion } from "./app-version";
import { resolveMapPinThumb } from "./map-pin-thumb";

function pinThumbUrl(path: string, width: number): string {
  const params = new URLSearchParams({
    url: path,
    w: String(width),
    q: "65",
    v: getAppVersion(),
  });
  return `/_next/image?${params.toString()}`;
}

describe("resolveMapPinThumb", () => {
  it("returns null for empty sources", () => {
    assert.equal(resolveMapPinThumb(undefined), null);
    assert.equal(resolveMapPinThumb(""), null);
    assert.equal(resolveMapPinThumb("   "), null);
  });

  it("routes local heroes through /_next/image at pin size", () => {
    const thumb = resolveMapPinThumb("/events/sosua-diving-adventures-daily.jpg");
    assert.ok(thumb);
    assert.equal(
      thumb.src,
      pinThumbUrl("/events/sosua-diving-adventures-daily.jpg", 96),
    );
    assert.match(thumb.srcSet ?? "", /w=96.*1x/);
    assert.match(thumb.srcSet ?? "", /w=128.*2x/);
    assert.equal(thumb.sizes, "48px");
  });

  it("strips local cache-busters before optimizing", () => {
    const thumb = resolveMapPinThumb("/events/aura.jpg?v=1");
    assert.ok(thumb);
    assert.equal(thumb.src, pinThumbUrl("/events/aura.jpg", 96));
  });

  it("passes through URLs Next cannot optimize", () => {
    const remote = "https://example.com/flyer.jpg";
    const thumb = resolveMapPinThumb(remote);
    assert.deepEqual(thumb, { src: remote, sizes: "48px" });
  });
});
