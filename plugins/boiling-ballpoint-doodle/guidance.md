---
id: "077"
title: Boiling ballpoint doodle
category: faceless
genre: "everyday comedy (cartoon meme)"
technique: [svg, canvas2d, dom]
difficulty: 2
duration_s: 8
narration: false
name_vi: "Nét bút bi sôi nguệch ngoạc"
description: "Hoạt hình nét bút bi rung liên tục trên giấy ngà, tô bút dạ lem, một phòng một tình huống."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 077 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

# 077 · Boiling Ballpoint Doodle

## 1. Visual Style & Art Direction
- **Aesthetic**: Raw, expressive ballpoint-pen doodle on cream ruled notebook paper (`#FAF8F0`) with continuous 10fps "boiling line" jitter (`q = Math.floor(s * 10)`), giving every hand-drawn stroke lively cartoon energy.
- **Lighting & Mood**: Flat notebook-paper clarity with crisp cobalt ballpoint ink (`#1E40AF`), sunny yellow highlight (`#FFD84D`), and bright sticky-note punchline card (`#FFF066`). Relatable, deadpan, comedic.
- **Typography**: Casual handwritten/comic display (`Comic Sans MS`, `Chalkboard SE`, `cursive`) on a slightly tilted yellow sticky note.

## 2. Color Palette
| Role | Hex | Usage |
|---|---|---|
| Notebook Paper | `#FAF8F0` | Warm cream ruled background |
| Ruled Margin | `#D4E0EE` | Subtle horizontal notebook lines |
| Ballpoint Ink | `#1E40AF` | Primary boiling-line character & props |
| Sun & Alarm | `#FF9922` | Window glare & comic `"RING!!"` burst |
| Sticky Note | `#FFF066` | Bottom punchline card |
| Ink Black | `#141824` | Handwritten punchline text |

## 3. Layer & Composition Rules
- **Layer Stack (back to front)**:
  1. **Ruled Notebook Paper**: Cream paper with pale blue horizontal lines and pink left margin rule.
  2. **Bedroom Window & Glaring Sun (Top-Left/Right)**: Boiling-line window frame with radiating sunbeams.
  3. **Stick Character in Bed & Alarm Clock (Center)**: Round-headed sleeper under a boiling-line blanket + shaking alarm clock on nightstand.
  4. **DOM Sticky-Note Punchline**: Tilted yellow note at bottom (`"Five more minutes... forever."`).
- **Framing**:
  - **9:16 (1080×1920)**: Window at `18–32%` Y; bed & character centered at `48–66%` Y; yellow sticky note at `76–88%` Y.
  - **16:9 (960×540)**: Bed & sleeper centered (`x=46%, y=56%`), glaring window on left (`x=18%`), shaking alarm clock on right (`x=76%`), yellow sticky note anchored cleanly at bottom-center (`y=78–94%`).

## 4. Motion & Timing Grammar
- **Deterministic Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All boiling-line vertex offsets use deterministic pseudo-random noise seeded by `q = Math.floor(s * 10)`.
- **Beat Pacing (6s Preview / 8s Full)**:
  - `0.0–1.5s`: Calm snooze — character sleeps peacefully in bed (`"Zzz"` bubbles float up) as sunbeams glare through the window.
  - `1.5–2.9s`: Alarm incident — bedside clock shakes violently with comic `"RING!!"` starburst.
  - `2.9–4.3s`: Over-the-top reaction — character yanks the blanket all the way over its head, leaving only two wide eyes peeking out.
  - `4.2–6.0s`: Yellow sticky note pops into place at bottom with the deadpan punchline.

## 5. Customizable Slots & Invariants
- **Slots**:
  - `tinh_huong`: Everyday 3-beat comedy (alarm clock, deadline, Monday morning).
  - `tu_tuong_thanh`: Comic onomatopoeia (`RING!!`, `PING!`, `BOOM`).
  - `cau_ket`: Handwritten punchline ending in `...` on the yellow sticky note.
- **Invariants**: 10fps deterministic boiling ballpoint lines on ruled paper, 3-beat escalation, and tilted yellow sticky-note punchline.
