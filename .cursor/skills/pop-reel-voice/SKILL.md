---
name: pop-reel-voice
description: >-
  Generates POP Events reel voiceover and optional music with the ElevenCreative
  connector. Use when the reel crew has a script and needs speech, a music bed,
  or a voiced mp4.
---

# Reel voice

Use the connected **ElevenCreative** MCP (`elevencreative`). Discover tools before calling them. Prefer speech generation; add a quiet music bed only if the user asked or the brief says so.

## Gate

If ElevenCreative is missing or needs sign-in, stop. Ask the user to:

1. Create an account at https://elevenlabs.io if they do not have one
2. Reload this window
3. Sign in when Cursor asks for ElevenCreative

Do not fall back to another TTS vendor.

## Generate

1. List voices. Pick one that fits the locale (`es` / `en` / `fr`) and a clear, warm read. Do not clone a real person’s voice.
2. Generate speech from the copy role’s voiceover. One request. If it is still running, wait — a retry bills a new generation.
3. Download the signed file promptly (`elevenlabsusercontent.com` links expire in about two hours).
4. Save audio as `marketing/drafts/reels/[reel-stem]-vo.[ext]`.
5. If a silent mp4 exists, mux with ffmpeg to `marketing/drafts/reels/[reel-stem]-voiced.mp4`. Keep 1080×1920. Do not overwrite the silent original.

Music, if requested: short bed, no vocals, ducked under the voice.

## After

Tell the user the file paths and the ElevenCreative Flow link. Hand everything to `pop-reel-review`. Do not post.
