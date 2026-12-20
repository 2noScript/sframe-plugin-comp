import * as THREE from "three";

const clamp = (v) => THREE.MathUtils.clamp(v, 0, 1);
const mix = THREE.MathUtils.lerp;
const ease = (s, a, b) => {
  const p = clamp((s - a) / (b - a));
  return p * p * (3 - 2 * p);
};
const random = (i) => {
  const v = Math.sin(i * 218.47 + 19.53) * 15731.743;
  return v - Math.floor(v);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const scoreEl = root.querySelector("[data-score]");
  const clockEl = root.querySelector("[data-clock]");
  const trickEl = root.querySelector("[data-trick]");
  const dialogEl = root.querySelector("[data-dialog]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.05, 160);
  const key = new THREE.DirectionalLight("#fff0dd", 2.4);
  key.position.set(-5, 9, 6);
  scene.add(key, new THREE.HemisphereLight("#ff9a3c", "#3a2a5e", 1.35));

  const materials = new Map();
  const matte = (color) => {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    return materials.get(color);
  };
  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new THREE.Mesh(geo, typeof mat === "string" ? matte(mat) : mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  };
  const box = (w, h, d, m, x, y, z, p) => mesh(new THREE.BoxGeometry(w, h, d), m, x, y, z, p);

  // Pixelated PS1 ground texture
  const px = document.createElement("canvas");
  px.width = 32;
  px.height = 32;
  const bctx = px.getContext("2d");
  const cols = ["#c8b2c2", "#b099aa", "#d9c3d2", "#9e8698"];
  for (let i = 0; i < 1024; i++) {
    bctx.fillStyle = cols[Math.floor(random(i) * 4)];
    bctx.fillRect(i % 32, Math.floor(i / 32), 1, 1);
  }
  const tex = new THREE.CanvasTexture(px);
  tex.magFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  box(18, 0.2, 10, new THREE.MeshLambertMaterial({ map: tex }), 0, -0.15, 0);

  // Sunset sun + terracotta buildings
  mesh(new THREE.IcosahedronGeometry(1.7, 1), new THREE.MeshBasicMaterial({ color: "#ffe14a" }), 4.4, 3.2, -9);
  for (const [bx, bh] of [[-5.2, 3.8], [-3.2, 5.2], [2.4, 4.4], [5.8, 3.4]]) {
    box(1.5, bh, 1.4, "#c9623a", bx, bh * 0.5 - 0.1, -4.5);
    box(0.28, 0.28, 0.06, "#ffc57a", bx - 0.3, bh * 0.7, -3.78);
    box(0.28, 0.28, 0.06, "#ffc57a", bx + 0.3, bh * 0.5, -3.78);
  }

  // Gold grind rail
  box(5.4, 0.16, 0.12, "#e8b21c", 0, 0.72, 0);
  box(0.1, 0.68, 0.1, "#c89614", -2.4, 0.35, 0);
  box(0.1, 0.68, 0.1, "#c89614", 2.4, 0.35, 0);

  // PS1 Skater
  const skater = new THREE.Group();
  scene.add(skater);
  box(0.44, 0.58, 0.28, "#5fd6a0", 0, 0.82, 0, skater);
  box(0.36, 0.34, 0.28, "#f0c29e", 0, 1.28, 0, skater);
  box(0.42, 0.12, 0.32, "#e8405a", 0.04, 1.48, 0, skater);
  for (const lx of [-0.12, 0.12]) box(0.13, 0.4, 0.18, "#4b4fa8", lx, 0.35, 0, skater);
  const deck = box(0.96, 0.08, 0.28, "#3ee8f0", 0, 0.11, 0, skater);
  for (const wx of [-0.3, 0.3]) box(0.14, 0.12, 0.29, "#1a1a1a", wx, 0.04, 0, skater);

  // Unlock pedestal + spinning prize deck
  const pedestal = mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.48, 8), "#ffd93a", 3.5, 0.24, -0.75);
  const prizeDeck = box(0.38, 1.25, 0.08, "#ff3dc8", 3.5, 1.35, -0.75);
  pedestal.visible = false;
  prizeDeck.visible = false;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const track = ease(t, 0.1, 4.2);
      skater.position.x = mix(-4.4, 2.8, track);
      const lift = ease(t, 0.7, 1.9) * (1 - ease(t, 3.2, 4.0));
      skater.position.y = lift * 0.9;
      deck.rotation.x = ease(t, 0.7, 1.6) * Math.PI * 2;
      skater.rotation.z = 0.14 * Math.sin(t * 3.2);

      const unlocked = t >= 4.0;
      pedestal.visible = unlocked;
      prizeDeck.visible = unlocked;
      prizeDeck.rotation.y = t * 2.8;

      camera.position.set(4.1 - 1.2 * track, 3.1, 10.0 - 1.2 * ease(t, 4.0, 5.2));
      camera.lookAt(unlocked ? 2.4 : 0.1, 1.15, unlocked ? -0.5 : 0);

      // HUD updates
      const score = t < 1.2 ? 0 : t < 2.4 ? 300 : t < 3.6 ? 1200 : 2900;
      scoreEl.textContent = String(score).padStart(4, "0");
      clockEl.textContent = t < 3.0 ? "2:30" : "2:29";
      if (t >= 0.8 && t < 2.1) {
        trickEl.textContent = "KICKFLIP!";
        trickEl.style.opacity = "1";
      } else if (t >= 2.2 && t < 3.8) {
        trickEl.textContent = "+ GRIND RAIL";
        trickEl.style.opacity = "1";
      } else {
        trickEl.style.opacity = "0";
      }

      const dp = ease(t, 4.2, 4.7);
      dialogEl.style.transform = `translate(-50%, ${120 * (1 - dp)}px)`;

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) used.add(o.material);
      });
      for (const m of used) m.dispose();
      tex.dispose();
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
