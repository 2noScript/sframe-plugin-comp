---
id: "007"
title: Text-message story
category: faceless
genre: "text-message story / family emotions"
technique: [dom, svg]
difficulty: 2
duration_s: 6
narration: false
name_vi: "Truyện tin nhắn"
description: "Kể chuyện gia đình qua màn hình chat, từng tin hiện ra."
---

# 007 · Text-message story

Build a reversal from two speakers, an incoming line and an unsent response. Anchor the conversation inside the phone bezel.

[Library image](thumb.webp) · [Preview document](preview/index.html) · [Layout](preview/style.css) · [Frame logic](preview/animation.js)

## Prepare the scene

The supplied scene **Text-message story** runs for 6 seconds at 960 × 540. This is a reference size and duration. Compose for the requested frame and let recorded dialogue determine the final cut when present.

- Replace the sample copy before delivery. Text to locate in the document includes “FAMILY TEXTS mom just learned to send stickers new phone · first time texting Mom online Mom, I set up your phon…”. Check dynamic labels in `animation.js` as well.
- Locate the scene elements via `.chat-phone-wrap`, `.chat-draft`, `.chat-caret`. Keep their selectors in sync with the module when editing markup.
- Reference swatches in the package include `#2A2230`, `#FFFFFF`, `#FFC94D`, `#6B35E8`, `#4A3E54`, `#22A85A`, `#D9C6E8`. Check contrast against the actual composited background before substituting a new palette.

## Motion and sound direction

Tilt the entire phone gently as bubbles arrive. Type the obvious reply, erase it in a burst and replace it with the line that changes the meaning.

Check the longest bubble against the screen edge. Give incoming messages a distinct sound and keep the deleted reply silent. Sound cues are production suggestions. Check the media track separately.

For a longer sequence, extend the anticipation or the reading hold around the main event. Retime the linked channels together and add a new consequence before repeating a motion. For portrait framing, place the secondary text outside the main travel path and recheck both extremes.

## Build in SFrame

- **dom** · Measure live HTML after the font loads. Fit the longest localized line inside its container at the delivery ratio.
- **svg** · Preserve the SVG viewBox and the local origin of each animated group. Scope masks and paint references to the current instance.

For a sample copy, run `sframe comp init --template 007 --json`. For an animated film, start a fresh Comp without `--template`. Rebuild the visual technique around the approved shots using the Film SDK. Keep a single `main[data-clip-api="1"][data-clip-kind="comp"]` and use the clip's source tick in `renderFrame`.

### Pinned scripts and integrity

- [sframe-sdk.min.js](https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js) · `sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=`

## Review

Compare the opening, the midpoint and the last visible frame with the intended visual progression. Seek back to the midpoint and check registration against the first pass. Inspect the final crop at Library size. After editing, run `sframe fingerprint <directory> --json` followed by `sframe validate-comp <directory> --json`.
