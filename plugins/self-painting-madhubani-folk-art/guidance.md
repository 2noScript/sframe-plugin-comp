---
id: "082"
title: Self-painting Madhubani folk art
category: ads
genre: "sweets shop / wedding gifts"
technique: [svg, canvas2d, dom]
difficulty: 3
duration_s: 8
narration: false
name_vi: "Tranh dân gian Madhubani tự vẽ"
description: "Tranh dân gian viền đôi màu phẳng tự vẽ ra trên giấy thủ công, đối xứng quanh trục giữa."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 082 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 082 · Self-Painting Madhubani Folk Art

## 1. Visual Style & Art Direction
- **Aesthetic**: Intricate Mithila / Madhubani folk painting on handmade cream paper (`#FAF2DF`) — bold double-line black ink borders (`#1F1916`), geometric hatching (*kachni*), and vivid flat mineral pigment fills (*bharni*) painting themselves progressively onto the sheet.
- **Lighting & Mood**: Crisp, joyful daylight clarity over warm textured paper. Festive, auspicious, handcrafted.
- **Typography**: Ornate classic serif (`Georgia`, `Times New Roman`, serif) inside a framed folk signboard at the lower center.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Handmade Paper | `#FAF2DF` | Warm cream Mithila backdrop |
| Border Cobalt | `#24529E` | Outer geometric fish-and-lotus frame |
| Sun Marigold | `#F2B82E` | Radiant sun & ceremonial laddoo sweets |
| Crimson Vermilion | `#D93829` | Lotus petals & peacock accents |
| Tree Emerald | `#2E7D32` | Tree of Life foliage |
| Peacock Teal | `#1E7898` | Fanned-tail peacocks |
| Ink Outline | `#1F1916` | Signature Madhubani double-line strokes |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Handmade Paper & Geometric Border**: Cream sheet framed by a repeating blue-and-marigold lotus/fish border.
  2. **Sun & Tree of Life (Center)**: Radiant sunburst crown + symmetrical Tree of Life with hatched leaves.
  3. **Fanned-Tail Peacocks (Left & Right)**: Symmetrical jewel-toned peacocks flanking the tree.
  4. **Ceremonial Elephant & Sweets**: Decorated elephant walking in carrying a golden pyramid of round sweets.
  5. **DOM Folk Shop Signboard**: Centered lower signboard (`MITHILA SWEETS · FESTIVE GIFTS`).
- **Framing**:
  - **9:16 (1080×1920)**: Geometric border frames `5%` margin; Tree of Life & sun at `24–54%` Y; elephant & peacocks at `56–76%` Y; signboard at `80–90%` Y.
  - **16:9 (960×540)**: Full widescreen Mithila tapestry; Tree of Life centered (`x=50%, y=44%`), peacocks at `x=24%, 76%`, ceremonial elephant walking in on lower-right (`x=68%`), signboard centered at bottom (`y=83%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Progressive border draw, motif reveal, peacock fan-out, and elephant walk derive strictly from `seconds = timeTicks / ticksPerSecond`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.2s`: Outer cobalt-and-marigold geometric border paints around the cream paper.
  - `1.2–2.6s`: Radiant sun and symmetrical Tree of Life double-outline and fill in.
  - `2.6–3.8s`: Flanking peacocks unfurl their fanned teal-and-crimson tail feathers.
  - `3.8–5.2s`: Ceremonial elephant carrying golden sweets walks in; shop signboard locks into place.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `ten_tiem`: Sweets / gift shop name.
  - `qua_tang`: Festive gift motif carried by the elephant.
- **Invariants**: Madhubani double-line black ink outlines, geometric border frame, vivid flat mineral fills, and symmetrical folk composition.
