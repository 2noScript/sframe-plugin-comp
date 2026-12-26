import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutBack = (t) => {
  const u = clamp01(t) - 1;
  return 1 + 2.4 * u * u * u + 1.4 * u * u;
};

function plastic(color) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.16,
    metalness: 0.04,
  });
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const words = Array.from(root.querySelectorAll(".k-word"));

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#e9a6d6");

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 40);

  const key = new THREE.DirectionalLight("#fff4e0", 2.3);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  const fill = new THREE.HemisphereLight("#ffeaf8", "#915386", 1.25);
  scene.add(key, fill);

  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(28, 28),
    new THREE.MeshStandardMaterial({ color: "#f0bee2", roughness: 0.35 })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Mascot: Glossy Penguin in two espresso cups
  const mascot = new THREE.Group();
  mascot.position.set(-1.35, 0, 0.2);

  const cupMat = plastic("#fff7e8");
  const navyMat = plastic("#202b46");
  const beakMat = plastic("#ff9922");

  for (const cx of [-0.3, 0.3]) {
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 24), cupMat);
    cup.position.set(cx, 0.21, 0);
    cup.castShadow = true;
    mascot.add(cup);
  }

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.55, 10, 24), navyMat);
  body.position.y = 0.85;
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 16), cupMat);
  belly.position.set(0, 0.78, 0.18);
  belly.scale.set(1, 1.25, 0.7);

  // Eyes & beak
  for (const ex of [-0.15, 0.15]) {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 10), plastic("#11131a"));
    eye.position.set(ex, 1.15, 0.41);
    mascot.add(eye);
  }
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.22, 14), beakMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, 1.05, 0.48);

  // Mustache
  for (const side of [-1, 1]) {
    const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.14, 6, 10), plastic("#1a1518"));
    stache.rotation.z = side * 1.25;
    stache.position.set(side * 0.11, 0.98, 0.44);
    mascot.add(stache);
  }

  // Chef hat
  const hatBrim = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.22, 20), cupMat);
  hatBrim.position.y = 1.44;
  const hatPuff = new THREE.Mesh(new THREE.SphereGeometry(0.34, 20, 16), cupMat);
  hatPuff.position.y = 1.66;
  hatPuff.scale.set(1.1, 0.78, 1.1);

  mascot.add(body, belly, beak, hatBrim, hatPuff);
  scene.add(mascot);

  // Mid-air Pizza Assembly Group
  const pizza = new THREE.Group();
  const crust = new THREE.Mesh(new THREE.CylinderGeometry(0.98, 0.94, 0.11, 36), plastic("#e8a652"));
  crust.castShadow = true;
  pizza.add(crust);

  const sauce = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.84, 0.03, 32), plastic("#d93829"));
  sauce.position.y = 0.06;
  pizza.add(sauce);

  const toppings = [];
  const cheeseMat = plastic("#fff1b8");
  const pepMat = plastic("#c92a22");
  const basilMat = plastic("#48a84c");

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const r = 0.46;
    const tx = Math.cos(a) * r;
    const tz = Math.sin(a) * r;

    const pep = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.03, 18), pepMat);
    pizza.add(pep);
    toppings.push({ mesh: pep, tx, ty: 0.09, tz, delay: 1.35 + i * 0.16, startX: tx * 4, startY: 2.2 });

    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), cheeseMat);
    ch.scale.set(1.2, 0.4, 1.2);
    pizza.add(ch);
    toppings.push({ mesh: ch, tx: tx * 0.65, ty: 0.085, tz: tz * 0.65, delay: 1.15 + i * 0.14, startX: -tx * 3, startY: 2.0 });

    if (i % 2 === 0) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), basilMat);
      leaf.scale.set(1.5, 0.25, 0.8);
      pizza.add(leaf);
      toppings.push({ mesh: leaf, tx: tx * 0.35, ty: 0.11, tz: tz * 0.35, delay: 2.45 + i * 0.12, startX: 0, startY: 2.6 });
    }
  }
  scene.add(pizza);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      const camZoom = smoothstep(3.4, 5.2, s);
      camera.position.set(camZoom * 0.45, 2.0 + Math.sin(s * 1.1) * 0.08, 6.0 - camZoom * 0.65);
      camera.lookAt(0.25, 1.15, 0);

      // Mascot bounce
      mascot.position.y = Math.abs(Math.sin(s * 3.5)) * 0.14;
      mascot.rotation.y = 0.38 + Math.sin(s * 2.2) * 0.14;

      // Pizza toss arc (0s -> 1.2s) then hover & spin
      const toss = clamp01(s / 1.15);
      const px = -1.1 + smoothstep(0, 1.15, s) * 2.15;
      const py = 1.1 + easeOutBack(toss) * 0.65 + Math.sin(s * 2.8) * 0.08;
      pizza.position.set(px, py, 0.1);
      pizza.rotation.x = 0.42 + Math.sin(s * 1.6) * 0.08;
      pizza.rotation.y = s * 1.3;

      // Toppings fly onto crust
      for (const top of toppings) {
        const p = smoothstep(top.delay, top.delay + 0.55, s);
        top.mesh.visible = p > 0.01;
        top.mesh.position.set(
          THREE.MathUtils.lerp(top.startX, top.tx, p),
          THREE.MathUtils.lerp(top.startY, top.ty, p),
          THREE.MathUtils.lerp(top.startX * 0.4, top.tz, p)
        );
        top.mesh.scale.setScalar(0.3 + p * 0.7);
      }

      // Karaoke words
      words.forEach((w) => {
        const start = Number(w.dataset.start || 3.5);
        const p = smoothstep(start, start + 0.45, s);
        const bounce = Math.sin(clamp01((s - start) / 0.5) * Math.PI) * -10;
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 16 + bounce}px) scale(${0.85 + p * 0.15})`;
        w.style.color = p > 0.8 ? "#ffe34d" : "#fff7e8";
      });

      renderer.render(scene, camera);
    },
    dispose() {
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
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
