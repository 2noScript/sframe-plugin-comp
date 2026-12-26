import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const beforeEl = root.querySelector("[data-before]");
  const featuresEl = root.querySelector("[data-features]");
  const ctaEl = root.querySelector("[data-cta]");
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
  const bgColor = new THREE.Color("#2f3e46");
  scene.background = bgColor;

  // Isometric-style OrthographicCamera
  const aspect = canvas.width / canvas.height;
  const viewSize = 4.6;
  const camera = new THREE.OrthographicCamera(
    -viewSize * aspect,
    viewSize * aspect,
    viewSize,
    -viewSize,
    0.1,
    60
  );
  camera.position.set(7.5, 6.8, 7.5);
  camera.lookAt(0, 0.5, 0);

  const keyLight = new THREE.DirectionalLight("#fff6e0", 2.2);
  keyLight.position.set(6, 10, 4);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);
  scene.add(new THREE.HemisphereLight("#bae6fd", "#334155", 1.1));

  const island = new THREE.Group();
  scene.add(island);

  const cubeGeo = new THREE.BoxGeometry(0.48, 0.48, 0.48);
  const voxels = [];

  function addVoxel(x, y, z, colBefore, colAfter, explodeable = true) {
    const mat = new THREE.MeshStandardMaterial({ color: colBefore, roughness: 0.78 });
    const m = new THREE.Mesh(cubeGeo, mat);
    m.position.set(x * 0.5, y * 0.5, z * 0.5);
    m.castShadow = true;
    m.receiveShadow = true;
    island.add(m);
    const idx = voxels.length;
    voxels.push({
      mesh: m,
      mat,
      base: new THREE.Vector3(x * 0.5, y * 0.5, z * 0.5),
      dir: new THREE.Vector3(
        (hash(idx * 3.1) - 0.5) * 6,
        1.5 + hash(idx * 7.3) * 4.5,
        (hash(idx * 5.7) - 0.5) * 6
      ),
      colBefore: new THREE.Color(colBefore),
      colAfter: new THREE.Color(colAfter),
      explodeable,
    });
  }

  // Layered soil base (stationary floating core)
  for (let x = -4; x <= 4; x++) {
    for (let z = -4; z <= 4; z++) {
      addVoxel(x, -1, z, "#5c4033", "#6b4c35", false);
      if (Math.abs(x) <= 3 && Math.abs(z) <= 3) {
        addVoxel(x, -2, z, "#422d24", "#4a3328", false);
      }
      if (Math.abs(x) <= 1 && Math.abs(z) <= 1) {
        addVoxel(x, -3, z, "#2d1f18", "#35241c", false);
      }
      // Top surface: gloomy mud -> lush checkerboard grass + cedar deck
      const isDeck = x >= 1 && z >= 0;
      const grassAfter = (x + z) % 2 === 0 ? "#4ade80" : "#22c55e";
      const topAfter = isDeck ? "#d97706" : grassAfter;
      const topBefore = (x + z) % 2 === 0 ? "#526348" : "#3f4d38";
      addVoxel(x, 0, z, topBefore, topAfter, true);
    }
  }

  // Voxel tree & white garden wall
  for (let y = 1; y <= 3; y++) addVoxel(-3, y, -3, "#4a3b32", "#78350f", true);
  for (let dx = -4; dx <= -2; dx++) {
    for (let dz = -4; dz <= -2; dz++) {
      addVoxel(dx, 4, dz, "#3f4d38", "#16a34a", true);
    }
  }
  for (let x = -2; x <= 3; x++) addVoxel(x, 1, -4, "#64748b", "#f8fafc", true);

  // String lights (appear in night finale)
  const lightGroup = new THREE.Group();
  const bulbMat = new THREE.MeshBasicMaterial({ color: "#fde047" });
  for (let i = -3; i <= 3; i++) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.16), bulbMat);
    b.position.set(i * 0.5, 1.8 - Math.cos(i * 0.3) * 0.2, -1.6);
    lightGroup.add(b);
  }
  island.add(lightGroup);

  const skyDay = new THREE.Color("#38bdf8");
  const skyNight = new THREE.Color("#3b1d5e");
  const skyBefore = new THREE.Color("#2f3e46");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Buoyant floating island bob
      island.position.y = Math.sin(t * 1.8) * 0.14;
      island.rotation.y = Math.sin(t * 0.45) * 0.12;

      // Explode at 1.4s -> peak at 2.2s -> reassemble by 3.2s
      const expOut = easeInOut(clamp((t - 1.3) / 0.85));
      const expIn = easeInOut(clamp((t - 2.2) / 0.95));
      const expAmt = expOut * (1 - expIn);
      const isAfter = t >= 2.2;

      for (const v of voxels) {
        v.mat.color.copy(isAfter ? v.colAfter : v.colBefore);
        if (v.explodeable && expAmt > 0.001) {
          v.mesh.position.copy(v.base).addScaledVector(v.dir, expAmt);
          v.mesh.rotation.set(expAmt * 3, expAmt * 2, 0);
        } else {
          v.mesh.position.copy(v.base);
          v.mesh.rotation.set(0, 0, 0);
        }
      }

      // Sky transitions: gloomy -> clear blue -> purple night
      if (t < 2.2) {
        bgColor.copy(skyBefore);
      } else if (t < 4.2) {
        bgColor.copy(skyBefore).lerp(skyDay, easeInOut(clamp((t - 2.2) / 1.0)));
      } else {
        bgColor.copy(skyDay).lerp(skyNight, easeInOut(clamp((t - 4.2) / 1.2)));
      }

      lightGroup.visible = t >= 4.0;

      if (beforeEl) beforeEl.style.opacity = t < 2.1 ? "1" : "0";
      if (featuresEl) featuresEl.style.opacity = t >= 3.3 ? String(clamp((t - 3.3) / 0.4)) : "0";
      if (ctaEl) ctaEl.style.opacity = t >= 4.4 ? String(clamp((t - 4.4) / 0.4)) : "0";

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        if (obj.material) used.add(obj.material);
      });
      for (const m of used) m.dispose?.();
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
