---
id: "145"
title: Motion Title
category: title
genre: typography
technique: [dom]
difficulty: 1
duration_s: 4
narration: false
---

[Use this guide in an SFrame Comp](https://github.com/2noScript/sframe/blob/main/skills/sframe-comp/references/comp-style-guides.md)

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
<template data-clip-kind="comp" data-clip-name="Motion Title" data-clip-duration-ms="4000">
  <link rel="stylesheet" href="./style.css">
  <article class="motion-title">
    <div class="motion-title__copy">
      <span class="motion-title__rule" aria-hidden="true"></span>
      <h1 class="motion-title__title">The opening</h1>
      <p class="motion-title__subtitle">An introduction to the story</p>
    </div>
  </article>
  <script type="module" src="./animation.js"></script>
</template>
```

**style.css**

```css
.motion-title {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  padding: 8%;
  box-sizing: border-box;
  overflow: hidden;
  background: #18203a;
  color: #fff4e2;
  font-family: system-ui, sans-serif;
}

.motion-title__copy {
  width: 100%;
}

.motion-title__rule {
  display: block;
  width: 18%;
  height: 4px;
  background: #ffad78;
  transform-origin: left center;
}

.motion-title__title {
  margin: 0.28em 0 0.12em;
  font-size: clamp(32px, 7vmin, 136px);
  line-height: 1.04;
}

.motion-title__subtitle {
  margin: 0;
  color: #dce0ee;
  font-size: clamp(18px, 2.8vmin, 54px);
  line-height: 1.3;
}
```

**animation.js**

```js
function reveal(seconds, start, duration) {
  const progress = Math.max(0, Math.min(1, (seconds - start) / duration));
  return 1 - (1 - progress) ** 3;
}

export function mount(root, { ticksPerSecond }) {
  const rule = root.querySelector(".motion-title__rule");
  const title = root.querySelector(".motion-title__title");
  const subtitle = root.querySelector(".motion-title__subtitle");
  if (!rule || !title || !subtitle) throw new Error("Missing Motion Title elements");

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      const ruleProgress = reveal(seconds, 0, 0.45);
      const titleProgress = reveal(seconds, 0, 0.65);
      const subtitleProgress = reveal(seconds, 0.3, 0.6);

      rule.style.transform = `scaleX(${ruleProgress})`;
      title.style.opacity = String(0.45 + 0.55 * titleProgress);
      title.style.transform = `translateY(${(1 - titleProgress) * 0.28}em)`;
      subtitle.style.opacity = String(subtitleProgress);
      subtitle.style.transform = `translateY(${(1 - subtitleProgress) * 0.6}em)`;
    },
  };
}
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
- **Contract**: Export `mount(root, { ticksPerSecond })` returning `{ renderFrame({ timeTicks }), dispose() }`. All reveal progresses and ambient glow drift derive deterministically from `seconds = timeTicks / ticksPerSecond`.
- **Easing**: Cubic ease-out `1 - (1 - p)^3` staggered across eyebrow (`0.0s`), accent rule (`0.05s`), title (`0.12s`), and subtitle (`0.35s`), holding cleanly for reading.

### Customizable Slots & Invariants
- **Replaceable Slots**: Chapter eyebrow, main title, supporting subtitle, accent color.
- **Invariants**: Clean editorial hierarchy, left-anchored horizontal accent rule, staggered cubic ease-out entrance with generous reading hold.

## Xem trước mẫu Comp 16:9

Mẫu **145** dài 4 giây. Tiêu đề và dòng phụ đi vào theo hai nhịp, rồi giữ đủ lâu để đọc. Ảnh Library lấy từ frame 91 tại 30 fps.

Xem [trang Comp](preview/index.html), [CSS](preview/style.css) và [module chuyển động](preview/animation.js).
