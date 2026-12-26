---
id: "063"
title: 60s color horror movie poster
category: faceless
genre: "comedy horror / Halloween"
technique: [svg, canvas2d, webgl-shader, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Poster phim kinh dị màu 60s"
description: "Cảnh phim kinh dị hài màu rực thập niên 60 vẽ phẳng, hạt phim, quả cầu đổi tím sang xanh."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 063 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 063 · 60s Color Horror Movie Poster

## 1. Visual Style & Art Direction
- **Aesthetic**: Vivid 1960s Technicolor horror-comedy movie poster — saturated crimson, deep plum, and eerie chartreuse-green glow with subtle 35mm film grain and soft lens vignette.
- **Lighting & Mood**: Theatrical low-key lighting shifting dramatically from mysterious purple parlor (`0–2s`) to neon-green supernatural surge (`2–4.5s`). Strong rim light on curtains, crystal ball, and silhouette.
- **Typography**: Bold condensed retro B-movie display (`Impact`, `Arial Black`, `system-ui` `900`) with contrasting pink/magenta accent word (`#FF4FA3`) and crisp dark drop shadow.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Backdrop Plum | `#1D0B24` | Deep theatrical shadow wall |
| Velvet Curtain | `#A81838` | Draped side curtains with fold highlights |
| Crystal Purple | `#8C3AF2` | Initial mystic orb glow |
| Eerie Green | `#42FF6E` | Supernatural burst, cat eyes, bone x-ray glow |
| Candle Gold | `#FFB84D` | Flickering flanking candle flames |
| Lip & Accent Pink | `#FF4FA3` | Fortune-teller lips & 2nd poster title word |
| Poster Cream | `#FFF3DC` | Crisp retro title & billing block |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Parlor Wall & Radial Glow**: Deep plum backdrop with dynamic central radial light (purple → neon green).
  2. **Velvet Curtains**: Left/right scalloped crimson drapes framing the center stage.
  3. **Fortune-Teller Witch**: Centered bust silhouette with emerald eyes, crimson smile, gold hoop earrings, and raised hands flanking the orb (flashing x-ray skeleton hand during the green surge).
  4. **Table, Candles & Crystal Ball**: Foreground draped table with two flickering candles and glowing glass crystal ball.
  5. **Black Cat Silhouette**: Steps in from lower-right (`3.2–4.5s`) with glowing green slit eyes.
  6. **35mm Film Grain + DOM Poster Title**: Subtle animated film grain + 2-line retro movie title (`NIGHT OF THE` / `CRYSTAL GRIN`).
- **Framing**:
  - **9:16 (1080×1920)**: Curtains frame outer `12%` margins; witch centered at `22–65%` Y; crystal ball at `55–72%` Y; 2-line poster title at `76–90%` Y.
  - **16:9 (960×540)**: Wide velvet curtains at `0–16%` and `84–100%` X; fortune-teller & crystal ball centered (`x=50%`); black cat on right foreground; poster title anchored cleanly at lower-left/bottom-center (`y=74–92%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All flame flicker, green surge, x-ray flash, cat entrance, and film grain are pure functions of `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.8s`: Purple mystic calm — candles flicker (`sin(t * 17)`), purple orb swirls gently.
  - `1.8–2.8s`: Eerie green burst — crystal ball shifts purple → `#42FF6E`, radial light floods the witch's face and flashes skeletal hand bones.
  - `2.8–4.2s`: Witch grins wider, black cat prowls into foreground right with glowing green eyes.
  - `4.2–6.0s`: Camera punches in slightly (`scale 1.0 → 1.06`) as the 2-line 60s poster title slams into place.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `nhan_kenh` / `tieu_de`: 2-line B-movie title (`<= 18` chars/line) with accent word in pink `#FF4FA3`.
  - `nhan_vat`: Central mystic/spooky character behind the glowing focal prop.
  - `linh_vat`: Secondary eerie silhouette (black cat, raven, bat).
- **Invariants**: Must preserve the purple-to-neon-green color shift, symmetrical velvet curtain framing, and 35mm film grain texture.
