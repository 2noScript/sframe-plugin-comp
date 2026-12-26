import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

function makeWoodTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#7a4d30";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#5c3720";
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 12) {
    ctx.beginPath();
    for (let x = 0; x <= 256; x += 16) {
      const yy = y + Math.sin(x * 0.05 + y * 0.2) * 3;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const beforeEl = root.querySelector("[data-before]");
  const afterEl = root.querySelector("[data-after]");
  const offerEl = root.querySelector("[data-offer]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: false,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#5c3a24");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 60);

  const keyLight = new THREE.DirectionalLight("#fff1d6", 2.2);
  keyLight.position.set(-4, 7, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);
  scene.add(new THREE.HemisphereLight("#ffe8c8", "#4d3220", 1.2));

  const paper = (color) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.88, metalness: 0.02, side: THREE.DoubleSide });

  // Wooden desk surface
  const desk = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshStandardMaterial({ map: makeWoodTex(), roughness: 0.78 })
  );
  desk.rotation.x = -Math.PI / 2;
  desk.receiveShadow = true;
  scene.add(desk);

  // Open Pop-up Book Cover & Pages
  const book = new THREE.Group();
  const cover = new THREE.Mesh(new THREE.BoxGeometry(7.8, 0.14, 5.0), paper("#8c4a2f"));
  cover.position.y = 0.07;
  cover.castShadow = true;
  cover.receiveShadow = true;
  book.add(cover);

  const pageL = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.12, 4.7), paper("#f9f1e1"));
  pageL.position.set(-1.86, 0.18, 0);
  pageL.receiveShadow = true;
  const pageR = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.12, 4.7), paper("#f9f1e1"));
  pageR.position.set(1.86, 0.18, 0);
  pageR.receiveShadow = true;
  book.add(pageL, pageR);

  // Spine crease
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 4.75), paper("#d9cbb3"));
  spine.position.set(0, 0.17, 0);
  book.add(spine);
  scene.add(book);

  // Old paper scene (folds down on hinge)
  const oldHinge = new THREE.Group();
  oldHinge.position.set(0, 0.25, -0.6);
  const oldWall = new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.8, 0.06), paper("#d4a373"));
  oldWall.position.set(-0.6, 0.9, 0);
  oldWall.castShadow = true;
  const oldBox = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.7, 0.65), paper("#b5835a"));
  oldBox.position.set(-1.1, 0.35, 0.55);
  oldBox.castShadow = true;
  oldHinge.add(oldWall, oldBox);
  scene.add(oldHinge);

  // New mint-and-cream pop-up house & trees (pop up on hinges!)
  const newHinge = new THREE.Group();
  newHinge.position.set(0, 0.25, -0.2);

  const houseWall = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.85, 0.08), paper("#b7e4c7"));
  houseWall.position.set(0.35, 0.92, 0);
  houseWall.castShadow = true;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.95, 4), paper("#d97746"));
  roof.rotation.y = Math.PI / 4;
  roof.position.set(0.35, 2.25, 0);
  roof.castShadow = true;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.95, 0.1), paper("#fdf6e9"));
  door.position.set(0.35, 0.48, 0.06);
  newHinge.add(houseWall, roof, door);

  // Two paper cutout trees flanking house
  for (const [tx, tz, col] of [
    [-1.4, 0.8, "#74c69d"],
    [2.1, 0.75, "#52b788"],
  ]) {
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.6, 0.06), paper("#8c583a"));
    trunk.position.set(tx, 0.3, tz);
    trunk.castShadow = true;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 16), paper(col));
    crown.rotation.x = Math.PI / 2;
    crown.position.set(tx, 0.85, tz);
    crown.castShadow = true;
    newHinge.add(trunk, crown);
  }
  scene.add(newHinge);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Old paper scene folds flat at 1.6s -> 2.4s
      const foldDown = easeInOut(clamp((t - 1.6) / 0.75));
      oldHinge.rotation.x = -foldDown * (Math.PI / 2);
      oldHinge.visible = foldDown < 0.98;

      // New pop-up scene springs upright at 2.3s -> 3.2s
      const popRaw = clamp((t - 2.3) / 0.85);
      const pop = popRaw > 0 ? easeOutBack(popRaw) : 0;
      newHinge.rotation.x = -(1 - pop) * (Math.PI / 2);
      newHinge.visible = popRaw > 0;

      // Labels & offer card
      if (beforeEl) beforeEl.style.opacity = t < 2.2 ? "1" : "0";
      if (afterEl) afterEl.style.opacity = t >= 2.6 ? String(clamp((t - 2.6) / 0.35)) : "0";
      if (offerEl) offerEl.style.opacity = String(clamp((t - 3.9) / 0.45));

      // Gentle continuous camera drift over book
      const drift = clamp(t / 6.0);
      camera.position.set(-1.4 + drift * 2.2, 4.4 - drift * 0.5, 7.8 - drift * 0.6);
      camera.lookAt(0.1, 0.8, 0);

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (obj.material) used.add(obj.material);
      });
      for (const m of used) {
        m.map?.dispose?.();
        m.dispose?.();
      }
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
