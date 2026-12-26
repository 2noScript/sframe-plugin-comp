---
id: "148"
title: Papercraft Structures
category: papercraft
genre: "paper structures"
technique: [three, papercraft]
difficulty: 3
duration_s: 5
narration: false
description: "A Three.js starter for combining flat cards, slotted crosses, and folded box props."
---

**SFrame Clip API 1** · Start from this template’s `preview/` using `sframe comp init --template 148 --json`. Keep the complete HTML document, pinned SDK, `data-clip-style`, `data-clip-entry` and one `main[data-clip-api="1"][data-clip-kind="comp"]`. In `animation.js`, use `export default SFrame.defineClip({ type: "comp", mount, renderFrame, dispose })`. Return per-placement state from `mount`, render by source tick and release resources in `dispose({ state })`. Refresh the fingerprint and run `sframe validate-comp <directory> --json`.

[Use this guide in an SFrame Comp](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/comp-style-guides.md)

## 1. Intent

Build a set from distinct fold mechanisms. The starter demonstrates a flat card, a slotted cross and a folded box.

## 2. Suitable content

Use for buildings, trees, lamps, product props, and scenes where the construction itself needs to read. Use Popup 3D for a starter organized around one central reveal.

## 3. Content inputs

| Input | Requirement |
| --- | --- |
| Prop list | Required. Give every prop a recognizable silhouette and a use in the shot. |
| Mechanism | Choose card for a flat cutout, cross for intersecting silhouettes, and box for an enclosed volume. |
| Print details | Choose the surface facing the camera and the ink details that make it recognizable. |

## 4. Visual direction

Use print details that survive a small preview, such as windows, broad brick marks, leaf marks or seams. Color the exposed edges and separate each prop from the shared base.

## 5. Layout

The sample places three props across one page with space for each hinge to open. In a vertical frame, stagger them along depth and make room for the complete paths of the folds.

## 6. Timing

| Sample time | Visible beat |
| --- | --- |
| 0.28–1.83 s | The flat lantern rises. |
| 0.80–2.35 s | The tree opens and shows the slot intersection. |
| 1.32–2.87 s | The house reveals its roof and sides. |
| 2.87–5.00 s | A slow camera drift reveals the paper edges. |

## 7. Motion

Place hinge pivots where pieces meet the page. Stagger the reveals and move the camera enough to show real depth. If props share space, review their complete arcs for collisions.

## 8. Implementation

Drive the hinge angles and camera from source ticks. Release owned materials, geometry and textures when done. Use the [shared joint rules](https://github.com/Script-Frame/sframe-plugin-system-skills/blob/main/plugins/sframe-comp/references/papercraft.md#build-the-joints) to prevent intersections and keep objects on the page.

| Form | Build |
| --- | --- |
| Flat or layered card | Use `makeCard` with a readable outline, base pivot and separate print for each visible side. Offset each layer along the stacking axis. |
| Slotted cross | Use `crossCard` and give the secondary plane its own silhouette when the camera sees it. |
| Paired V-fold | Match the baseline axes and derive both rotations from the same progress. |
| Box or prism | Use `boxFold` or `prismFold`. Prepare art for each visible face and separate wall and roof phases when they need clearance. |
| Stepped relief or terrain | Set the visible side depths, anchors and contact height. For a bridge or stair, use the support surface to drive the character path. |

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
<main data-clip-api="1" data-clip-fingerprint="sha256:02b2f163ce23637f39feaa03092b2817b88e2c0aedb190a9e75100ed2ac76c24" data-clip-kind="comp" data-clip-name="Folded Forms" data-clip-duration-ms="5000" data-clip-width="960" data-clip-height="540">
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
import * as THREE from "three";
import { boxFold, crossCard, hinge, makeCard, paperTextures } from "paperkit-3d";

function phase(seconds, start) {
  const amount = Math.max(0, Math.min(1, (seconds - start) / 1.55));
  return amount * amount * (3 - 2 * amount);
}

function paintLantern(print) {
  print.gradient("#842b43", "#cf7048");
  print.draw(ink => {
    ink.fillStyle = "#f2c782";
    ink.fillRect(-0.23, 0.35, 0.46, 0.44);
    ink.strokeStyle = "#834a46";
    ink.lineWidth = 0.027;
    ink.strokeRect(-0.23, 0.35, 0.46, 0.44);
    ink.beginPath();
    ink.moveTo(0, 0.35);
    ink.lineTo(0, 0.79);
    ink.moveTo(-0.23, 0.57);
    ink.lineTo(0.23, 0.57);
    ink.stroke();
  });
}

function paintTree(print) {
  print.gradient("#315b4f", "#79a663");
  print.marks("leaf", { color: "#d3daad", alpha: 0.65, size: 0.1, density: 0.35 });
}

function paintHouse(print) {
  print.gradient("#c69469", "#f1dbab");
  print.marks("brick", { color: "#b78370", alpha: 0.35, size: 0.15, width: 1 });
  print.draw(ink => {
    ink.fillStyle = "#6b4c57";
    ink.fillRect(-0.13, 0, 0.26, 0.52);
    for (const x of [-0.46, 0.22]) {
      ink.fillStyle = "#96555d";
      ink.fillRect(x, 0.38, 0.23, 0.26);
      ink.fillStyle = "#ffe5a2";
      ink.fillRect(x + 0.035, 0.415, 0.16, 0.19);
    }
  });
}

function disposeScene(scene, textures) {
  const geometry = new Set();
  const materials = new Set();
  scene.traverse(object => {
    if (!object.isMesh) return;
    geometry.add(object.geometry);
    for (const material of [object.material].flat()) {
      materials.add(material);
      for (const asset of [material.map, material.normalMap, material.emissiveMap]) {
        if (asset) textures.add(asset);
      }
    }
  });
  for (const asset of geometry) asset.dispose();
  for (const asset of materials) asset.dispose();
  for (const asset of textures) asset.dispose();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing papercraft canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#dac5a5");
  const camera = new THREE.PerspectiveCamera(31, canvas.width / canvas.height, 0.1, 40);
  const light = new THREE.DirectionalLight("#ffdeb4", 2.1);
  light.position.set(-4, 7, 5);
  scene.add(light, new THREE.HemisphereLight("#e9e7d7", "#76617c", 2));

  const paper = paperTextures(renderer, { color: "#ede3c8", size: 128, seed: 47 });
  const page = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.13, 4), new THREE.MeshLambertMaterial({
    color: "#567e7c", map: paper.map, normalMap: paper.normalMap, normalScale: new THREE.Vector2(0.18, 0.18),
  }));
  page.position.y = -0.065;
  scene.add(page);

  const lantern = makeCard([
    [-0.36, 0], [0.36, 0], [0.36, 0.84], [0.46, 0.84], [0, 1.3], [-0.46, 0.84], [-0.36, 0.84],
  ], { paper, seed: 8, thickness: 0.031, paint: paintLantern });
  const tree = crossCard([
    [-0.14, 0], [0.14, 0], [0.16, 0.32], [0.57, 0.37], [0.4, 0.78], [0.55, 0.79],
    [0.28, 1.18], [0.35, 1.2], [0, 1.88], [-0.35, 1.2], [-0.28, 1.18], [-0.55, 0.79],
    [-0.4, 0.78], [-0.57, 0.37], [-0.16, 0.32],
  ], { paper, seed: 22, thickness: 0.034, paint: paintTree });
  const house = boxFold({
    w: 1.48, d: 1.1, wallH: 0.9, roofH: 0.48, overhang: 0.086,
    paper, seed: 44, thickness: 0.044,
    paints: {
      front: paintHouse,
      gable: print => { print.gradient("#b78a60", "#e4c28d"); },
      roof: print => {
        print.gradient("#693d50", "#9b534f");
        print.marks("scallop", { color: "#f2ba9b", alpha: 0.35, size: 0.12, width: 0.9 });
      },
    },
  });
  const folds = [
    hinge(lantern, { open: 0, at: new THREE.Vector3(-2.4, 0.02, 0.5) }),
    hinge(tree, { open: 0, at: new THREE.Vector3(-0.4, 0.023, 0.35) }),
    hinge(house, { open: 0, at: new THREE.Vector3(2.02, 0.028, 0.55) }),
  ];
  scene.add(...folds.map(fold => fold.group));
  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      camera.position.set(3.05 - seconds * 0.48, 4.25, 8.9 - seconds * 0.14);
      camera.lookAt(0, 0.48, 0);
      for (const [index, fold] of folds.entries()) fold.reset(phase(seconds, 0.28 + index * 0.52));
      renderer.render(scene, camera);
    },
    dispose() {
      disposeScene(scene, new Set([paper.map, paper.normalMap]));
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

## 9. Sound

Use short paper clicks at distinct arrivals when sound is part of the design. Layer room tone consistently across shots made from the same set.

## 10. Longer pieces

Reuse the prop builders across sets with coordinated stock, dimensions and joints. Stage new actions around the props, and connect shots with an object, gesture or sound.

## 11. Avoid

Check that bases meet the page and thick edges stay distinct. Scale back tiny surface marks that flicker or disappear at normal viewing size.

## 12. Review

Capture each hinge during travel, the open arrangement, and a closer frame with printed detail. Check intersections, contact with the page, visible folds and deterministic backward seek.

## AI Reproduction Spec (Style, Palette, Layers, Timing, Slots)

### Visual Style & Art Direction
- **Aesthetic**: Architectural papercraft miniature combining flat standee cards, slotted cross-plane trees, and folded 3D box buildings on a shared stage base.
- **Construction Treatment**: Clean matte card-stock materials (`MeshLambertMaterial` / `paperTextures`), visible slot joints on trees, and warm studio shadows anchoring every prop to the base.

### Color Palette
| Role | Hex | Usage |
|---|---|---|
| Base & Backdrop | `#EAE2D3`, `#D8CEBE` | Warm cream tabletop and stage plinth |
| Foliage & Trees | `#6A996E`, `#4E7A53`, `#8C6239` | Slotted cross-plane trees and trunks |
| Buildings | `#F7F1E5`, `#D96B52`, `#4B6E8C` | Folded box walls, pitched roofs, trim |

### Layer & Composition Rules
- **Layer Stack**: (1) Shared plinth base, (2) Slotted cross-plane foliage props, (3) Folded box architectural structures, (4) Optional flat character/prop standees.
- **9:16 & 16:9 Framing**: Three.js `PerspectiveCamera` at 3/4 isometric-like elevation showing both roof pitches and slotted tree intersections.

### Motion & Timing Grammar
- **Contract**: `mount(root, { ticksPerSecond })` returns instance state for `renderFrame({ state, timeTicks, params })`. Staggered prop pop-ups and camera orbit derive deterministically from `timeTicks / ticksPerSecond`.
- **Sequencing**: Plinth settles first, followed by sequential rise/unfold of slotted trees and folded box buildings.

### Customizable Slots & Invariants
- **Replaceable Slots**: Building count/proportions, roof/wall palette, foliage density, caption overlay.
- **Invariants**: Combination of flat cards, slotted crosses, and folded box props sharing a single stage plinth with crisp shadows.

## Xem trước mẫu Comp 16:9

Mẫu **148** dài 5 giây. Những tấm giấy lồng khớp lần lượt hiện thành cây và hai công trình trên cùng một đế. Ảnh Library lấy từ frame 114 tại 30 fps.

Xem [trang Comp](preview/index.html), [CSS](preview/style.css) và [module chuyển động](preview/animation.js).

The [preview import map](preview/index.html) declares the CDN modules used by this sample.
