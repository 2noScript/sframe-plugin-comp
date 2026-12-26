---
id: "147"
title: Papercraft Popup 3D
category: papercraft
genre: "paper diorama"
technique: [three, papercraft]
difficulty: 3
duration_s: 3
narration: false
description: "A WebGL diorama with thick paper shapes, visible folds, and depth."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 147 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Reveal a tiny world as thick printed pieces rise from a page, with depth visible in the folds, overlaps and camera angle.

## 2. Suitable content

Use for an opening diorama, a cinematic reveal of a place, or a story with layered sets and jointed characters. Choose Structures when the construction of the props is the main point.

## 3. Content inputs

| Input | Requirement |
| --- | --- |
| World and subject | Required. One focal structure or character and a recognizable setting. |
| Action | Required. Define the opening pose, decisive movement, and final pose. |
| Paper stock and atmosphere | Choose a palette, a fold character, and a key light direction before building the set. |

## 4. Visual direction

Use a distinct base, secondary scenery, and an accent on the main silhouette. The lighthouse starter pairs a blue base with amber and green cutouts. Show card thickness on the surfaces closest to the camera.

## 5. Layout

Use the page as a grounding plane. Stage one foreground piece, the main action plane, and a background layer. Check framing during the whole fold movement. In a vertical frame, adjust the camera extent and the page footprint to retain depth without empty edges.

## 6. Timing

| Sample time | Visible beat |
| --- | --- |
| 0.12–1.02 s | The lower hill lifts from the near side of the base. |
| 0.46–1.58 s | The tower opens behind it and becomes the visual focus. |
| 1.58–3.00 s | The open silhouette holds. |

## 7. Motion

Offset hinge starts to lead the viewer from the near layer to the subject. Use the camera, characters, props and effects as separate layers in the shot plan. Match camera direction and the subject's pose on either side of a cut. [Papercraft motion](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/papercraft.md#choreograph-the-shot)

## 8. Implementation

Load the Three.js renderer and PaperKit modules from the pinned CDN imports. Set the backing canvas size and create a scene, camera, lights and pivots per placement in `mount`. Prepare textures once per paper stock with `paperTextures`. Sample hinges and lighting from source ticks, render once per request, and release the owned graphics resources. Set the camera projection and renderer size from the intended dimensions. Verify any custom shadows and postprocessing at the same tick in both runtimes. [Three.js and PaperKit declarations](preview/index.html)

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
        "three": "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js",
        "paperkit-3d": "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paperkit-3d.js"
      },
      "integrity": {
        "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.module.min.js": "sha256-hrzuJItk9EvPwjwzGudGGQYZV9WcqwQBcdy2+1kAvrY=",
        "https://cdn.jsdelivr.net/npm/three@0.185.0/build/three.core.min.js": "sha256-Dp3SeT4B0NnrTyqwC0/83USIJ16+vuXDH6jTR7wp8L8=",
        "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paperkit-2d.js": "sha256-h331FaoKKE0K+Mi3s/Eb93g0NzLgDZIbX33rb93Zi/E=",
        "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paperkit-3d.js": "sha256-YsTWOgU7iIz1ssNDAHs+sTYU6XbacZ/3/KdONNJD6aA=",
        "https://cdn.jsdelivr.net/gh/2noScript/papercraft@30e9aaff8aa244e2237f3ea8921952dcd2e8cda8/skills/papercraft/assets/lib/paper-motion.js": "sha256-hPGLuuI6RxI/gj12/m9Y3huD/Y3OzmR3AV+gPJWg5sY="
      }
    }
  </script>
  <link rel="stylesheet" data-clip-style href="./style.css">
  <script type="module" data-clip-entry src="./animation.js"></script>
</head><body>
<main data-clip-api="1" data-clip-fingerprint="sha256:a4351c62f3b831dea28dc8b261a48db43bc0eb420f77426e7ea2483500eca3ea" data-clip-kind="comp" data-clip-name="Paper Lighthouse" data-clip-duration-ms="3000" data-clip-width="960" data-clip-height="540">
  <canvas class="paper-stage" width="640" height="360" aria-hidden="true"></canvas>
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
import * as THREE from "three";
import { hinge, makeCard, paperTextures } from "paperkit-3d";

function ease(time, start, duration) {
  const progress = Math.max(0, Math.min(1, (time - start) / duration));
  return progress * progress * (3 - 2 * progress);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing Papercraft canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#efe3ce");

  const aspect = canvas.width / canvas.height;
  const camera = new THREE.OrthographicCamera(-2.2 * aspect, 2.2 * aspect, 2.2, -2.2, 0.1, 30);
  camera.position.set(4.2, 4.0, 7.5);
  camera.lookAt(0, 0.65, 0);
  const key = new THREE.DirectionalLight("#fff0c8", 2.2);
  key.position.set(-3, 6, 4);
  scene.add(key, new THREE.HemisphereLight("#c9ddf0", "#938269", 2.3));

  const page = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.15, 3.8),
    new THREE.MeshLambertMaterial({ color: "#487c88" }),
  );
  page.position.y = -0.075;
  scene.add(page);

  const paper = paperTextures(renderer, { color: "#f2e5cb", size: 128, seed: 31 });
  const tower = makeCard([
    [-0.52, 0], [0.52, 0], [0.29, 1.62], [0.5, 1.62], [0, 2.12],
    [-0.5, 1.62], [-0.29, 1.62],
  ], { paper, thickness: 0.045, seed: 22, paint: print => print.fill("#e89e57") });
  const hill = makeCard([
    [-1.4, 0], [1.4, 0], [1.15, 0.32], [0.65, 0.28], [-0.12, 0.7], [-0.8, 0.36],
  ], { paper, thickness: 0.035, seed: 51, paint: print => print.fill("#4a8171") });
  const towerFold = hinge(tower, { open: 0, at: new THREE.Vector3(0.32, 0.02, -0.45) });
  const hillFold = hinge(hill, { open: 0, at: new THREE.Vector3(-0.5, 0.02, 0.74) });
  scene.add(towerFold.group, hillFold.group);

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      hillFold.reset(ease(seconds, 0.12, 0.9));
      towerFold.reset(ease(seconds, 0.46, 1.12));
      renderer.render(scene, camera);
    },
    dispose() {
      const textures = new Set([paper.map, paper.normalMap]);
      for (const mesh of [tower, hill, page]) {
        mesh.geometry.dispose();
        for (const material of [mesh.material].flat()) {
          for (const texture of [material.map, material.emissiveMap]) {
            if (texture) textures.add(texture);
          }
          material.dispose();
        }
      }
      for (const texture of textures) texture.dispose();
      renderer.dispose();
    },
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

### Lighting values for a paper diorama

Use one set of values as your starting point for `paperLights`. Adjust the angle and intensity to keep the silhouette readable at the selected camera angle.

```json
{
  "daylight": {
    "key": "#ffe4bf",
    "keyIntensity": 2.4,
    "keyDir": [-0.62, 0.83, 0.52],
    "fill": "#d0e5ee",
    "fillIntensity": 0.72,
    "sky": "#f0e3cc",
    "ground": "#716376",
    "skyIntensity": 0.61
  },
  "coastal_dusk": {
    "key": "#ffc093",
    "keyIntensity": 2.1,
    "keyDir": [-0.82, 0.50, 0.42],
    "fill": "#a0b7de",
    "fillIntensity": 0.58,
    "sky": "#d3bfc8",
    "ground": "#515878",
    "skyIntensity": 0.8
  },
  "moonlight": {
    "key": "#abcbf2",
    "keyIntensity": 1.9,
    "keyDir": [0.60, 0.80, 0.48],
    "fill": "#e9b493",
    "fillIntensity": 0.44,
    "sky": "#879fbd",
    "ground": "#414b66",
    "skyIntensity": 0.75
  }
}
```

## 9. Sound

Time a paper lift or flap to the main hinge. Add dialogue, foley, and ambience as audio cues with enough tail to bridge a planned cut.

## 10. Longer pieces

Build reusable paper sets and character rigs. Stage distinct wide, action and reaction moments. Plan a match on motion, shape or sound between shots and capture around each seam.

## 11. Avoid

Make the hinge visibly attached to the page and preserve the silhouette as the camera moves. Keep thick edges, folds and highlights readable at the final preview size.

## 12. Review

Capture before the first fold, midway through each reveal, and at the hold. Check card thickness, layer separation, full framing, seek order and worker output.

## AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Pop-up storybook 3D WebGL diorama built from thick card-stock planes, visible hinge folds, and warm directional studio lighting.
- **Paper & Fold Treatment**: `paperkit-3d` cards with tangible paper thickness, crisp creases, and `PCFSoftShadowMap` shadows cast across the folded stage base.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Stage & Sky | `#DCE9F5`, `#F3EAD8` | Cool studio sky and warm cream paper base |
| Folded Hills & Water | `#6C9A8B`, `#4B7B8C`, `#3B5F70` | Layered pop-up hills and water plane |
| Hero Structure | `#E86F52`, `#FFF7EA`, `#2B2A29` | Lighthouse tower, beacon glow, ink accents |

### Layer & Composition Rules
- **Layer Stack**: (1) Folded horizontal base plane (water/ground), (2) Pop-up hill cards unfolding along Z-hinges, (3) Hero folded 3D structure (lighthouse/building), (4) Studio directional + hemisphere lights.
- **9:16 & 16:9 Framing**: Three.js `PerspectiveCamera` framed 3/4 above the pop-up crease so both the base fold and vertical hero silhouette read clearly.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. All hinge fold angles (`0° → 90°`) and camera moves derive deterministically from `timeTicks / ticksPerSecond` and dispose Three.js resources on `dispose({ state })`.
- **Sequencing**: Base hills unfold first (`0–1.2s`), followed by the hero tower unfolding from its crease (`1.0–2.4s`) with smooth ease-out damping.

### Customizable Slots & Invariants
- **Replaceable Slots**: Hero pop-up structure, hill/water colors, lighting mood, title/caption overlay.
- **Invariants**: Visible paper thickness, hinged 3D folds unfolding from a flat base plane, soft studio shadows.

## Xem trước mẫu Comp 16:9

Mẫu **147** dài 3 giây. Đồi giấy bật trước, rồi tháp hải đăng mở từ nếp gấp trên mặt nước. Ảnh Library lấy từ frame 68 tại 30 fps.

Xem [trang Comp](preview/index.html), [CSS](preview/style.css) và [module chuyển động](preview/animation.js).

The [preview import map](preview/index.html) declares the CDN modules used by this sample.
