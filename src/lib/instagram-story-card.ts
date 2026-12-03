import type { Locale } from "@/i18n/config";
import type { Event } from "./types";
import {
  DEFAULT_STORY_FIELD,
  getStoryFieldOverride,
  storyFieldGradientFromPixels,
  type StoryFieldGradient,
} from "./instagram-story-card-field";
import { getEventCardObjectPosition } from "./event-images";
import {
  CARD_RADIUS,
  CARD_W,
  CARD_X,
  CARD_Y,
  IMAGE_H,
  STORY_COLORS,
  STORY_H,
  STORY_W,
  flyerCoverAnchorFromObjectPosition,
  posterCardSize,
  storyCardImageSrc,
  type FlyerCoverAnchor,
} from "./instagram-story-card-layout";

export { storyCardImageSrc, wrapTextLines } from "./instagram-story-card-layout";

/** Draw img cover-cropped into dest (matches server flyerCoverBuffer). */
function drawImageCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  anchor: FlyerCoverAnchor = "top",
): void {
  const sw = img.naturalWidth;
  const sh = img.naturalHeight;
  if (sw < 1 || sh < 1 || dw < 1 || dh < 1) return;
  const scale = Math.max(dw / sw, dh / sh);
  const rw = sw * scale;
  const rh = sh * scale;
  const xBias =
    anchor === "left" || anchor === "northwest" || anchor === "southwest"
      ? 0
      : anchor === "right" || anchor === "northeast" || anchor === "southeast"
        ? 1
        : 0.5;
  const yBias =
    anchor === "top" || anchor === "northwest" || anchor === "northeast"
      ? 0
      : anchor === "bottom" || anchor === "southwest" || anchor === "southeast"
        ? 1
        : 0.5;
  const ox = dx + (dw - rw) * xBias;
  const oy = dy + (dh - rh) * yBias;
  ctx.drawImage(img, ox, oy, rw, rh);
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`story card image failed: ${src}`));
    img.src = src;
  });
}

function fieldGradientFromImage(img: HTMLImageElement): StoryFieldGradient {
  const sample = document.createElement("canvas");
  sample.width = 48;
  sample.height = 48;
  const sampleCtx = sample.getContext("2d", { willReadFrequently: true });
  if (!sampleCtx) return DEFAULT_STORY_FIELD;
  sampleCtx.drawImage(img, 0, 0, 48, 48);
  try {
    const { data } = sampleCtx.getImageData(0, 0, 48, 48);
    return storyFieldGradientFromPixels(data, 4);
  } catch {
    return DEFAULT_STORY_FIELD;
  }
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/**
 * 9:16 page-preview — fixed 3:4 cream poster (cover-cropped flyer).
 * Title/place go in the caption.
 */
export async function buildInstagramStoryPreviewBlob(
  event: Event,
  _locale: Locale,
): Promise<Blob | null> {
  if (typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = STORY_W;
  canvas.height = STORY_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const { width: cardW, height: cardH } = posterCardSize(CARD_W, IMAGE_H);
  let img: HTMLImageElement | null = null;
  let field = getStoryFieldOverride(event.id) ?? DEFAULT_STORY_FIELD;
  const imageSrc = storyCardImageSrc(event.imageUrl);
  if (imageSrc) {
    try {
      img = await loadImage(imageSrc);
      field = getStoryFieldOverride(event.id) ?? fieldGradientFromImage(img);
    } catch {
      img = null;
    }
  }

  const bg = ctx.createLinearGradient(0, 0, STORY_W, STORY_H);
  bg.addColorStop(0, field.from);
  bg.addColorStop(1, field.to);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, STORY_W, STORY_H);

  const cardX = cardW === CARD_W ? CARD_X : Math.round((STORY_W - cardW) / 2);
  const cardY = cardH === IMAGE_H ? CARD_Y : Math.round((STORY_H - cardH) / 2);
  const radius = Math.min(CARD_RADIUS, Math.floor(Math.min(cardW, cardH) / 8));

  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.22)";
  ctx.shadowBlur = 36;
  ctx.shadowOffsetY = 18;
  roundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.fillStyle = STORY_COLORS.card;
  ctx.fill();
  ctx.restore();

  const anchor = flyerCoverAnchorFromObjectPosition(
    getEventCardObjectPosition(event.id),
  );

  ctx.save();
  roundedRect(ctx, cardX, cardY, cardW, cardH, radius);
  ctx.clip();
  if (img) {
    drawImageCover(ctx, img, cardX, cardY, cardW, cardH, anchor);
  } else {
    ctx.fillStyle = STORY_COLORS.imageFallback;
    ctx.fillRect(cardX, cardY, cardW, cardH);
  }
  ctx.restore();

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), "image/png");
  });
}
