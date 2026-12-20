import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const bubbleEl = root.querySelector("[data-bubble]");
  const statEl = root.querySelector("[data-stat]");
  const footerEl = root.querySelector("[data-footer]");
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
  scene.background = new THREE.Color("#f9c5d5");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 60);
  camera.position.set(0, 1.1, 8.6);
  camera.lookAt(0, 0.4, 0);

  const key = new THREE.DirectionalLight("#ffffff", 2.4);
  key.position.set(-3, 7, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  scene.add(new THREE.HemisphereLight("#fff1f5", "#e08da6", 1.25));

  // Glossy rubber balloon material
  const latex = (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.16,
      metalness: 0.08,
    });

  // Pastel pink studio floor
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 16),
    new THREE.MeshStandardMaterial({ color: "#f4adc2", roughness: 0.7 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -1.2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Balloon T-Rex Character (left)
  const dino = new THREE.Group();
  dino.position.set(-1.55, -0.35, 0);
  const gMat = latex("#4ade80");
  const seg = (r, len, mat, x, y, z, rx = 0, rz = 0) => {
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 12, 20), mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, 0, rz);
    m.castShadow = true;
    dino.add(m);
    return m;
  };
  // Torso, head, snout, tail, legs
  seg(0.45, 0.75, gMat, 0, 0.45, 0, 0, -0.15);
  seg(0.42, 0.5, gMat, 0.35, 1.25, 0, 0, 1.2);
  seg(0.32, 0.5, gMat, -0.65, -0.1, 0, 0, 0.9);
  seg(0.24, 0.45, gMat, -0.2, -0.45, 0.25);
  seg(0.24, 0.45, gMat, 0.2, -0.45, -0.25);

  // Tiny reaching balloon arms
  const armL = seg(0.13, 0.28, gMat, 0.48, 0.65, 0.32, 0, -1.1);
  const armR = seg(0.13, 0.28, gMat, 0.48, 0.65, -0.32, 0, -1.1);

  // Red bow-tie
  const bowMat = latex("#ef4444");
  const bowL = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.25, 12), bowMat);
  bowL.rotation.z = -Math.PI / 2;
  bowL.position.set(0.38, 0.9, 0.14);
  const bowR = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.25, 12), bowMat);
  bowR.rotation.z = Math.PI / 2;
  bowR.position.set(0.38, 0.9, -0.14);
  dino.add(bowL, bowR);

  // Glossy black eyes
  const eyeMat = latex("#1e1b2e");
  for (const ez of [0.28, -0.28]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 12), eyeMat);
    eye.position.set(0.56, 1.38, ez);
    dino.add(eye);
  }
  scene.add(dino);

  // Teal Chair & Balloon Bar Chart (right)
  const chair = new THREE.Group();
  chair.position.set(1.85, -0.55, 0);
  const tealMat = new THREE.MeshStandardMaterial({ color: "#2dd4bf", roughness: 0.45 });
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 1.3), tealMat);
  seat.receiveShadow = true;
  seat.castShadow = true;
  chair.add(seat);
  for (const [lx, lz] of [
    [-0.7, -0.5],
    [0.7, -0.5],
    [-0.7, 0.5],
    [0.7, 0.5],
  ]) {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.65, 10), tealMat);
    leg.position.set(lx, -0.32, lz);
    chair.add(leg);
  }
  // 3 Balloon Chart Columns
  const barColors = ["#fb7185", "#fbbf24", "#38bdf8"];
  const barHeights = [0.65, 1.05, 1.45];
  const bars = [];
  for (let i = 0; i < 3; i++) {
    const b = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.18, barHeights[i], 10, 18),
      latex(barColors[i])
    );
    b.position.set(-0.45 + i * 0.45, barHeights[i] / 2 + 0.25, 0);
    b.castShadow = true;
    chair.add(b);
    bars.push(b);
  }
  scene.add(chair);

  // Helper Star & Inflating Balloon House
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), latex("#fde047"));
  star.position.set(0.3, 2.8, 0.3);
  scene.add(star);

  const house = new THREE.Group();
  const hBody = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.85, 0.9), latex("#60a5fa"));
  const hRoof = new THREE.Mesh(new THREE.ConeGeometry(0.88, 0.65, 4), latex("#f43f5e"));
  hRoof.rotation.y = Math.PI / 4;
  hRoof.position.y = 0.72;
  house.add(hBody, hRoof);
  house.position.set(0.25, 0.4, 0.9);
  house.scale.setScalar(0.001);
  scene.add(house);

  // Falling colorful beads
  const beads = [];
  const beadColors = ["#f43f5e", "#facc15", "#38bdf8", "#a855f7"];
  for (let i = 0; i < 16; i++) {
    const bd = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 12, 10),
      latex(beadColors[i % beadColors.length])
    );
    bd.position.set((hash(i * 3.1) - 0.5) * 6, 4, (hash(i * 7.3) - 0.5) * 2);
    scene.add(bd);
    beads.push(bd);
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Dino bouncy breathing & reaching
      const bounce = Math.abs(Math.sin(t * 4.2)) * 0.12;
      dino.position.y = -0.35 + bounce;
      dino.rotation.z = -0.06 - clamp((t - 1.0) / 1.0) * 0.12;
      armL.rotation.z = -1.1 + Math.sin(t * 9) * 0.25;
      armR.rotation.z = -1.1 + Math.sin(t * 9 + 0.5) * 0.25;

      // Star swoops down to tap lowest bar at 2.3s
      const sp = clamp((t - 1.8) / 0.8);
      star.position.set(0.3 + sp * 1.1, 2.8 - sp * 1.9, 0.3);
      star.rotation.y = t * 3.5;

      // Inflating balloon house pops at 3.5s
      const hp = clamp((t - 3.5) / 0.55);
      const hScale = hp > 0 ? easeOutBack(hp) : 0.001;
      house.scale.setScalar(hScale);
      house.rotation.y = Math.sin(t * 2) * 0.15;

      // Falling beads from 3.7s
      for (let i = 0; i < beads.length; i++) {
        const bp = clamp((t - 3.7 - hash(i) * 0.4) / 1.5);
        beads[i].visible = bp > 0;
        beads[i].position.y = 3.5 - bp * 4.5 + Math.abs(Math.sin(bp * Math.PI * 2)) * 0.35;
      }

      if (bubbleEl) bubbleEl.style.opacity = t < 2.8 ? "1" : "0";
      if (statEl) {
        const stp = clamp((t - 2.6) / 0.35);
        statEl.style.opacity = String(stp);
        statEl.style.transform = `scale(${0.75 + easeOutBack(stp) * 0.25})`;
      }
      if (footerEl) footerEl.style.opacity = String(clamp((t - 3.8) / 0.4));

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
