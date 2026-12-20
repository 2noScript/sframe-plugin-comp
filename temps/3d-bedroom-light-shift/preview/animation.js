import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const captionEl = root.querySelector("[data-caption]");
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
  const bgCol = new THREE.Color("#140f1a");
  scene.background = bgCol;

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 50);
  camera.position.set(0, 1.8, 7.6);
  camera.lookAt(0, 1.0, 0);

  const hemi = new THREE.HemisphereLight("#3b2838", "#0e0a14", 0.7);
  scene.add(hemi);

  const fireflyLight = new THREE.PointLight("#fde047", 2.0, 12, 1.4);
  fireflyLight.castShadow = true;
  fireflyLight.shadow.mapSize.set(1024, 1024);
  scene.add(fireflyLight);

  const wallMat = new THREE.MeshStandardMaterial({ color: "#2d1e2b", roughness: 0.88 });
  const floorMat = new THREE.MeshStandardMaterial({ color: "#211622", roughness: 0.82 });

  // Bedroom walls & floor
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), wallMat);
  backWall.position.set(0, 2.2, -2.2);
  backWall.receiveShadow = true;
  scene.add(backWall);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Moonlit Window
  const winBg = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2),
    new THREE.MeshBasicMaterial({ color: "#1e3a8a" })
  );
  winBg.position.set(0, 2.4, -2.16);
  scene.add(winBg);
  const moon = new THREE.Mesh(
    new THREE.CircleGeometry(0.35, 24),
    new THREE.MeshBasicMaterial({ color: "#fef08a" })
  );
  moon.position.set(0.45, 2.75, -2.14);
  scene.add(moon);

  // Pastel Star String across wall
  const starMat = new THREE.MeshBasicMaterial({ color: "#fde68a" });
  for (let i = -3; i <= 3; i++) {
    const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.12, 0), starMat);
    st.position.set(i * 0.75, 3.6 - Math.cos(i * 0.4) * 0.25, -2.0);
    scene.add(st);
  }

  // Cozy Kid's Bed (left)
  const bedMat = new THREE.MeshStandardMaterial({ color: "#475569", roughness: 0.8 });
  const bed = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.7, 1.8), bedMat);
  bed.position.set(-2.1, 0.35, -0.8);
  bed.castShadow = true;
  bed.receiveShadow = true;
  const blanket = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.76, 1.84),
    new THREE.MeshStandardMaterial({ color: "#64748b", roughness: 0.85 })
  );
  blanket.position.set(-2.4, 0.36, -0.8);
  scene.add(bed, blanket);

  // Red Toy Box (right)
  const box = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.85, 1.0),
    new THREE.MeshStandardMaterial({ color: "#dc2626", roughness: 0.75 })
  );
  box.position.set(1.9, 0.42, -0.5);
  box.castShadow = true;
  box.receiveShadow = true;
  scene.add(box);

  // Playful Monster Shadows on wall (disappear when firefly lights up)
  const monsterGroup = new THREE.Group();
  const monsterMat = new THREE.MeshBasicMaterial({ color: "#0b0810", transparent: true, opacity: 0.85 });
  const eyeMat = new THREE.MeshBasicMaterial({ color: "#fb923c" });
  for (const [mx, my] of [
    [-2.8, 1.9],
    [2.7, 2.0],
  ]) {
    const mBody = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20), monsterMat);
    mBody.position.set(mx, my, -2.12);
    const e1 = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), eyeMat);
    e1.position.set(mx - 0.16, my + 0.1, -2.1);
    const e2 = new THREE.Mesh(new THREE.CircleGeometry(0.06, 12), eyeMat);
    e2.position.set(mx + 0.16, my + 0.1, -2.1);
    monsterGroup.add(mBody, e1, e2);
  }
  scene.add(monsterGroup);

  // Cute Glowing Firefly + Halo
  const firefly = new THREE.Group();
  const ffBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 16, 12),
    new THREE.MeshBasicMaterial({ color: "#fef08a" })
  );
  const ffHalo = new THREE.Mesh(
    new THREE.SphereGeometry(0.38, 16, 12),
    new THREE.MeshBasicMaterial({
      color: "#fde047",
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
  );
  firefly.add(ffBody, ffHalo);
  scene.add(firefly);

  const warmWall = new THREE.Color("#2d1e2b");
  const coolWall = new THREE.Color("#1e325c");
  const warmBg = new THREE.Color("#140f1a");
  const coolBg = new THREE.Color("#0f1b38");
  const skyCol = new THREE.Color("#3b2838");
  const navyCol = new THREE.Color("#38bdf8");

  const words1 = ["Shadows", "look", "scary", "in", "the", "dark..."];
  const words2 = ["until", "one", "tiny", "light", "shines"];

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Light shift: 0-2.0s warm dark -> 2.0-3.8s soothing navy blue
      const shift = easeInOut(clamp((t - 1.8) / 1.8));
      wallMat.color.copy(warmWall).lerp(coolWall, shift);
      bgCol.copy(warmBg).lerp(coolBg, shift);
      hemi.color.copy(skyCol).lerp(navyCol, shift);

      // Firefly lifts off from toy box (1.8, 0.95) -> hovers below moonlit window (0, 1.65)
      const flyP = easeInOut(clamp((t - 1.4) / 2.4));
      const fx = 1.9 - flyP * 1.9 + Math.sin(t * 3.5) * 0.14;
      const fy = 0.95 + flyP * 0.72 + Math.cos(t * 4.2) * 0.08;
      const fz = -0.3 - flyP * 0.4;
      firefly.position.set(fx, fy, fz);
      fireflyLight.position.set(fx, fy, fz + 0.3);
      fireflyLight.intensity = 2.0 + shift * 14.0;
      ffHalo.scale.setScalar(0.8 + shift * 0.9 + Math.sin(t * 6) * 0.12);

      // Playful monster shadows fade away as firefly illuminates the room
      const mOp = 0.85 * (1 - clamp((t - 2.0) / 1.2));
      monsterMat.opacity = mOp;
      eyeMat.color.setRGB(0.98 * (1 - shift), 0.57 * (1 - shift), 0.24 * (1 - shift));
      monsterGroup.visible = mOp > 0.02;

      // Word-by-word cream serif caption (last word gold)
      if (captionEl) {
        const list = t < 3.0 ? words1 : words2;
        const localT = t < 3.0 ? t - 0.3 : t - 3.1;
        const count = Math.min(list.length, Math.max(0, Math.floor(localT / 0.32) + 1));
        const shown = list.slice(0, count);
        captionEl.innerHTML = shown
          .map((w, idx) =>
            idx === list.length - 1 ? `<span class="gold">${w}</span>` : w
          )
          .join(" ");
      }

      // Gentle camera drift
      camera.position.set(Math.sin(t * 0.5) * 0.25, 1.8 - shift * 0.15, 7.6 - shift * 0.6);
      camera.lookAt(0, 1.1, -0.8);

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
