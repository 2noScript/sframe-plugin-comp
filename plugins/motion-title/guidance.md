---
id: "145"
title: Motion Title
category: title
genre: "typography"
technique: [dom]
difficulty: 1
duration_s: 4
narration: false
description: "An animated typographic opener or chapter card for a short title and supporting line."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 145 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Introduce one subject with a clear typographic reveal and enough time to read it.

## 2. Suitable content

Use for an opener, chapter label, quote attribution, or a short closing statement. Use an illustration or story template when the viewer needs to follow action between characters.

## 3. Content inputs

| Input | Requirement |
| --- | --- |
| Title | Required. One idea, at most two lines in the final frame. |
| Subtitle | Optional. One supporting detail, at most two short lines. |
| Palette and font | Optional. Use brand colors when supplied and verify glyphs against the requested language. |

## 4. Visual direction

The starter uses warm white text `#fff4e2` on a deep blue `#18203a`. A small peach rule `#ffad78` introduces the accent. Establish text hierarchy with size and weight.

## 5. Layout

Keep the copy inside an 8% safe margin. Center the block vertically. On a vertical frame, review wrapping at delivery size and keep the title and its subtitle together.

## 6. Timing

| Sample time | Visible beat |
| --- | --- |
| 0–0.45 s | The title is already visible and the accent draws in. |
| 0.30–0.90 s | The supporting line settles into place. |
| 0.90–4.00 s | Both lines hold long enough to read. |

## 7. Motion

Lead with the title. Follow with the subtitle after roughly 0.3 s. Use a short vertical translation and easing that arrives at rest.

## 8. Implementation

Edit the strings in `index.html`, the design in `style.css`, and the reveal timings in `animation.js`. Compute each pose from `timeTicks`. For an optional subtitle, keep the expected element empty or update the markup and animation together.

<details>
<summary>Example source files</summary>

Adapt these files to the requested content, size, and duration. Run `sframe fingerprint` after the last asset or source edit.

**index.html**

```html
<!doctype html>
<html><head>
  <meta charset="utf-8">
  <script data-sframe-sdk src="https://cdn.jsdelivr.net/gh/2noScript/sframe-sdk@v0.1.0-dev.0/dist/sframe-sdk.min.js" integrity="sha256-URzZo1HO/yQEeZaZLYuQ+mGCB9T2BTDNCNFHZEKFgPk=" crossorigin="anonymous"></script>

  <link rel="stylesheet" data-clip-style href="./style.css">
  <script type="module" data-clip-entry src="./animation.js"></script>
</head><body>
<main data-clip-api="1" data-clip-fingerprint="sha256:3e951062458690a2b6e77313af7d3f5a1f57c5739ade866c74d80eb6650e1869" data-clip-kind="comp" data-clip-name="Motion Title" data-clip-duration-ms="4000" data-clip-width="960" data-clip-height="540">
  <article class="motion-title">
    <div class="motion-title__glow" aria-hidden="true"></div>
    <div class="motion-title__copy">
      <div class="motion-title__eyebrow">CHAPTER 01 · PROLOGUE</div>
      <span class="motion-title__rule" aria-hidden="true"></span>
      <h1 class="motion-title__title">The opening</h1>
      <p class="motion-title__subtitle">An introduction to the story</p>
    </div>
  </article>
</main>
</body></html>
```

**style.css**

```css
.motion-title {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 8% 9%;
  box-sizing: border-box;
  overflow: hidden;
  background: radial-gradient(circle at 22% 35%, #283562, #18203a 62%, #0f1528);
  color: #fff4e2;
  font-family: "Be Vietnam Pro", system-ui, sans-serif;
}

.motion-title__glow {
  position: absolute;
  width: 520px;
  height: 520px;
  left: -80px;
  top: -120px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 173, 120, 0.16), rgba(255, 173, 120, 0) 70%);
  pointer-events: none;
}

.motion-title__copy {
  position: relative;
  width: 100%;
}

.motion-title__eyebrow {
  font-size: 12px;
  font-weight: 800;
  letter-spacing: 0.24em;
  color: #ffad78;
  margin-bottom: 14px;
}

.motion-title__rule {
  display: block;
  width: 120px;
  height: 4px;
  border-radius: 2px;
  background: linear-gradient(90deg, #ffad78, #ffd6b8);
  transform-origin: left center;
}

.motion-title__title {
  margin: 20px 0 10px;
  font-family: "Playfair Display", Georgia, serif;
  font-size: 68px;
  font-weight: 800;
  line-height: 1.04;
  letter-spacing: -0.01em;
  text-shadow: 0 8px 24px rgba(10, 14, 30, 0.55);
}

.motion-title__subtitle {
  margin: 0;
  color: #dce0ee;
  font-size: 26px;
  font-weight: 500;
  line-height: 1.35;
}
```

**animation.js**

```js
function reveal(seconds, start, duration) {
  const progress = Math.max(0, Math.min(1, (seconds - start) / duration));
  return 1 - (1 - progress) ** 3;
}

function createScene(root, { ticksPerSecond }) {
  const glow = root.querySelector(".motion-title__glow");
  const eyebrow = root.querySelector(".motion-title__eyebrow");
  const rule = root.querySelector(".motion-title__rule");
  const title = root.querySelector(".motion-title__title");
  const subtitle = root.querySelector(".motion-title__subtitle");
  if (!rule || !title || !subtitle || !eyebrow || !glow) throw new Error("Missing Motion Title elements");

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      const eyeProgress = reveal(seconds, 0, 0.4);
      const ruleProgress = reveal(seconds, 0.05, 0.5);
      const titleProgress = reveal(seconds, 0.12, 0.65);
      const subtitleProgress = reveal(seconds, 0.35, 0.6);
      const drift = seconds * 4;

      glow.style.transform = `translate(${drift}px, ${drift * 0.5}px)`;
      eyebrow.style.opacity = String(eyeProgress);
      eyebrow.style.transform = `translateY(${(1 - eyeProgress) * 10}px)`;
      rule.style.transform = `scaleX(${ruleProgress})`;
      title.style.opacity = String(0.35 + 0.65 * titleProgress);
      title.style.transform = `translateY(${(1 - titleProgress) * 18}px)`;
      subtitle.style.opacity = String(subtitleProgress);
      subtitle.style.transform = `translateY(${(1 - subtitleProgress) * 16}px)`;
    },
    dispose() {},
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
```

</details>

## 9. Sound

A short accent can mark the title's arrival. Use an SFrame audio cue when it should travel with the Comp. Leave the sample silent when no audio is requested.

## 10. Longer pieces

Use separate cues for successive chapter cards. Preserve the same accent, margin, and text scale. Set the reading hold against the longest line and any voice cue.

## 11. Avoid

Reduce dense copy before shrinking the title. Reserve movement for the reveal so the viewer can read the final state.

## 12. Review

Capture the entrance, subtitle reveal and final hold. Verify the title is visible at frame zero, the subtitle stays inside the safe area, and seeking back recreates the same pose.

## AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Clean editorial typographic opener / chapter card with a warm accent rule over a deep midnight-indigo radial backdrop.
- **Typography & Glow**: High-contrast warm cream title (`#FFF4E2`, Playfair Display 800) with subtle depth shadow, soft cool-gray subtitle (`#DCE0EE`), and a subtle radial peach glow (`rgba(255,173,120,0.16)`).

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Background | `#18203A`, `#283562`, `#0F1528` | Deep midnight-indigo radial backdrop |
| Accent Rule & Eyebrow | `#FFAD78`, `#FFD6B8` | Horizontal rule and chapter eyebrow |
| Title & Subtitle | `#FFF4E2`, `#DCE0EE` | Primary title and supporting subtitle |

### Layer & Composition Rules
- **Layer Stack**: (1) Midnight-indigo radial backdrop + soft ambient peach glow, (2) Chapter eyebrow + horizontal accent rule, (3) Primary title + supporting subtitle.
- **9:16 & 16:9 Framing**: Left-aligned editorial copy block padded `8–9%` from frame edges, vertically centered, readable without clipping at both 960×540 and 1080×1920.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All reveal progresses and ambient glow drift derive deterministically from `seconds = timeTicks / ticksPerSecond`.
- **Easing**: Cubic ease-out `1 - (1 - p)^3` staggered across eyebrow (`0.0s`), accent rule (`0.05s`), title (`0.12s`), and subtitle (`0.35s`), holding cleanly for reading.

### Customizable Slots & Invariants
- **Replaceable Slots**: Chapter eyebrow, main title, supporting subtitle, accent color.
- **Invariants**: Clean editorial hierarchy, left-anchored horizontal accent rule, staggered cubic ease-out entrance with generous reading hold.

## Xem trước mẫu Comp 16:9

Mẫu **145** dài 4 giây. Tiêu đề và dòng phụ đi vào theo hai nhịp, rồi giữ đủ lâu để đọc. Ảnh Library lấy từ frame 91 tại 30 fps.

Xem [trang Comp](preview/index.html), [CSS](preview/style.css) và [module chuyển động](preview/animation.js).
