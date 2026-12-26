---
id: "146"
title: Papercraft Popup 2D
category: papercraft
genre: "paper illustration"
technique: [canvas2d, papercraft]
difficulty: 2
duration_s: 6
narration: false
description: "Layered printed paper illustrations with Canvas 2D parallax and cutout motion."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 146 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Build an illustrated scene from printed paper layers. Give each layer a silhouette and a distinct amount of motion.

## 2. Suitable content

Use for picture book scenes, stylized landscapes, diagram reveals, and cutout characters seen mainly from one angle. Choose Popup 3D for a camera move that exposes the sides of folds.

## 3. Content inputs

| Input | Requirement |
| --- | --- |
| Subject and action | Required. One silhouette with a clear action verb. |
| Setting | Required. Identify foreground, action plane, and distant backdrop. |
| Props and caption | Optional. Name the props that move or establish scale. Reserve room for any text. |

## 4. Visual direction

The sample uses muted warm sky paper, two cool hill tones, and an accent on the kite. Build seeded paper grain and use a thin printed edge around the important cutouts.

## 5. Layout

Use three depth planes with distinct overlaps. Let the backdrops extend beyond the canvas at their maximum offset. For a vertical composition, recompose the cutout paths around the center column and reserve space for a caption if needed.

## 6. Timing

| Sample time | Visible beat |
| --- | --- |
| 0–1.6 s | The sun and staggered hills settle into the scene. |
| 0.8–3.9 s | The primary kite rises and a smaller kite follows. |
| 3.9–6.0 s | The layered scene holds with a small drift in the kites. |

## 7. Motion

Move the near cutouts farther than the background. For a character, choreograph preparation, action and reaction using separate pieces for joints. Match movement or sound across the next shot.

## 8. Implementation

Build the shapes as Canvas paths and scope the canvas lookup to `root`. Decode local images and create the seeded grain once in `mount` with `paperkit-2d.js`. Convert y-up PaperKit shapes to y-down Canvas coordinates at the drawing boundary. Each frame, clear and redraw from back to front using `timeTicks`, wrapping temporary transforms in `save` and `restore`. For a rising cutout, keep the base anchored and change its projected height and shadow from the same tick. Resize the canvas, drawing dimensions, and paths together. See the [shared Papercraft techniques](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/papercraft.md).

<details>
<summary>Example source files</summary>

Adapt these files to the requested content, size, and duration. Run `sframe fingerprint` after the last asset or source edit.

**index.html**

```html
<!doctype html>
<html><head>
  <meta charset="utf-8">
  <script data-sframe-sdk src="https://cdn.jsdelivr.net/gh/Script-Frame/sframe-sdk@v1.0.0/dist/sframe-sdk.min.js" integrity="sha256-Y3ZAcDDpY5a3QvedjMJJXDHrQSIBHLa2yDeiZbj7gvw=" crossorigin="anonymous"></script>
  <script type="importmap">
    {
      "imports": {
        "paperkit-2d": "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paperkit-2d.js"
      },
      "integrity": {
        "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paperkit-2d.js": "sha256-h331FaoKKE0K+Mi3s/Eb93g0NzLgDZIbX33rb93Zi/E="
      }
    }
  </script>
  <link rel="stylesheet" data-clip-style href="./style.css">
  <script type="module" data-clip-entry src="./animation.js"></script>
</head><body>
<main data-clip-api="1" data-clip-fingerprint="sha256:a40783dcc1379210cfb69da6a707266d01d7d147b7503dd8f1ebbae609fadff1" data-clip-kind="comp" data-clip-name="Kites on the Hill" data-clip-duration-ms="6000" data-clip-width="960" data-clip-height="540">
  <canvas class="paper-stage" width="960" height="540" aria-hidden="true"></canvas>
</main>
</body></html>
```

**style.css**

```css
.paper-stage {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
```

**animation.js**

```js
import { paperSheet, rng } from "paperkit-2d";

const width = 960;
const height = 540;

function progress(seconds, start, duration) {
  const amount = Math.max(0, Math.min(1, (seconds - start) / duration));
  return amount * amount * (3 - 2 * amount);
}

function cutout(paper, x, y, path, drawInk) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const ink = layer.getContext("2d");
  ink.save();
  ink.clip(path);
  ink.drawImage(paper, x, y, width, height);
  if (drawInk) drawInk(ink);
  ink.restore();
  return layer;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing papercraft canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is required");

  const sky = paperSheet({ size: 256, color: "#e8bc98", seed: 18, grain: 0.025 });
  const sun = new Path2D();
  sun.ellipse(690, 172, 87, 87, 0, 0, 2 * Math.PI);
  const sunLayer = cutout(paperSheet({ size: 256, color: "#f4d48e", seed: 55 }), 0, 0, sun);
  const hills = [
    { color: "#b58176", line: "#d4a18d", seed: 21, start: 0.1, shape: "M0 345 Q120 258 223 317 T485 319 T770 284 T960 318 V540 H0Z" },
    { color: "#678687", line: "#7d9b97", seed: 31, start: 0.4, shape: "M0 371 Q95 342 231 383 T520 362 T791 358 T960 344 V540 H0Z" },
    { color: "#365967", line: "#648b89", seed: 54, start: 0.7, shape: "M0 454 Q115 416 277 445 T556 416 T778 458 T960 400 V540 H0Z" },
  ].map(({ color, line, seed, start, shape }) => {
    const path = new Path2D(shape);
    const layer = cutout(paperSheet({ size: 256, color, seed }), 0, 0, path, ink => {
      const random = rng(seed);
      ink.strokeStyle = line;
      ink.lineWidth = 2;
      ink.stroke(path);
      for (let index = 0; index < 56; index += 1) {
        const x = random() * width;
        const y = 285 + random() * 220;
        const length = 5 + random() * 12;
        ink.beginPath();
        ink.moveTo(x, y);
        ink.quadraticCurveTo(x + length / 2, y - 2, x + length, y);
        ink.stroke();
      }
    });
    return { layer, start };
  });
  const kite = new Path2D("M0 -55 L38 -13 L0 53 L-38 -13 Z");
  const bows = new Path2D("M-9 -5 L0 0 L9 -5 L9 5 L0 0 L-9 5 Z");
  const kiteColors = ["#a1424f", "#f3db9d", "#34646d"];

  function drawKite(x, y, angle, scale) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.scale(scale, scale);
    context.fillStyle = kiteColors[0];
    context.fill(kite);
    context.save();
    context.clip(kite);
    context.fillStyle = kiteColors[1];
    context.fill(new Path2D("M0 -58 L39 -13 L0 -7 Z"));
    context.fillStyle = kiteColors[2];
    context.fill(new Path2D("M-41 -15 L0 -7 L0 57 Z"));
    context.restore();
    context.strokeStyle = "#664455";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, 45);
    context.bezierCurveTo(-20, 87, 24, 114, 5, 162);
    context.stroke();
    context.fillStyle = "#f5e4b3";
    for (const [tailX, tailY] of [[-6, 77], [8, 106], [10, 141]]) {
      context.save();
      context.translate(tailX, tailY);
      context.fill(bows);
      context.restore();
    }
    context.restore();
  }

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      context.clearRect(0, 0, width, height);
      context.drawImage(sky, 0, 0, width, height);
      context.drawImage(sunLayer, 0, 33 * (1 - progress(seconds, 0.1, 1.4)));
      for (const { layer, start } of hills) {
        context.drawImage(layer, 0, 52 * (1 - progress(seconds, start, 0.9)));
      }
      const sway = Math.sin(seconds * 1.45);
      drawKite(390 + sway * 24, 550 - 410 * progress(seconds, 0.8, 2.5), 0.2 + 0.09 * sway, 1.1);
      drawKite(503 - sway * 20, 530 - 310 * progress(seconds, 1.4, 2.5), -0.22, 0.67);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
```

</details>

## 9. Sound

Time paper flaps, footsteps or wind accents to visible actions. Attach approved audio as SFrame cues at specific times. Keep music under any narration.

## 10. Longer pieces

Reuse printed silhouettes and the palette across shots. Change the staging when the action changes. Carry the subject's pose or direction of travel through each seam.

## 11. Avoid

Separate silhouettes that overlap more than intended. Seed texture and motion variation so a fresh seek draws the same scene.

## 12. Review

Capture frame zero, the action peak and the two sides of every transition. Check separate layer motion, legible silhouettes, full canvas coverage and identical poses when seeking backward.

## AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Tactile 2D layered printed-paper illustration with deckled/cut edges, subtle paper grain, and soft drop shadows between depth planes.
- **Paper & Shadow Treatment**: Multi-plane Canvas 2D cutouts (sky, 3 overlapping hills, foreground kites/props) with directional drop shadows separating each Z-plane.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Sky & Atmosphere | `#CFE6F7`, `#F4EFE2` | Layered sky backdrop and cream clouds |
| Paper Hills | `#7BA889`, `#58876A`, `#3E6950` | Three receding printed-paper hill planes |
| Accent Props | `#E85D4A`, `#F4B942`, `#2C3A47` | Kites, strings, and crisp ink details |

### Layer & Composition Rules
- **Layer Stack**: (1) Sky backdrop, (2) Far, mid, and near paper hills with drop shadows, (3) Independent animated paper cutouts (kites/characters), (4) Optional DOM title/caption overlay.
- **9:16 & 16:9 Framing**: Horizon hills occupy lower `45%` of the frame; hero paper cutouts fly across upper-center `20–60%` safe zone.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Parallax offsets and independent cutout oscillations derive deterministically from `timeTicks / ticksPerSecond`.
- **Parallax & Oscillation**: Foreground planes translate faster than distant hills; kites bob with smooth sinusoidal phase offsets.

### Customizable Slots & Invariants
- **Replaceable Slots**: Sky palette, hill silhouettes, hero cutout props, title/caption text.
- **Invariants**: Distinct layered paper planes with visible drop-shadow separation and smooth parallax depth.

## Xem trước mẫu Comp 16:9

Mẫu **146** dài 6 giây. Hai con diều chuyển động độc lập trên ba lớp đồi giấy và nền trời. Ảnh Library lấy từ frame 136 tại 30 fps.

Xem [trang Comp](preview/index.html), [CSS](preview/style.css) và [module chuyển động](preview/animation.js).

The [preview import map](preview/index.html) declares the CDN modules used by this sample.
