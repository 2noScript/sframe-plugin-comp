import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function clay(color) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.78,
    metalness: 0.02,
  });
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const words = Array.from(root.querySelectorAll(".clay-caption span"));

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
  scene.background = new THREE.Color("#cbbad0");
  scene.fog = new THREE.Fog("#cbbad0", 7, 16);

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 40);

  const key = new THREE.DirectionalLight("#ffe8c8", 2.2);
  key.position.set(-4, 6, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key, new THREE.HemisphereLight("#fff4e8", "#5a6e46", 1.25));

  // Mossy clay meadow
  const meadow = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 18),
    clay("#78a85a")
  );
  meadow.rotation.x = -Math.PI / 2;
  meadow.receiveShadow = true;
  scene.add(meadow);

  // Mushroom Cottage (Right)
  const house = new THREE.Group();
  house.position.set(1.65, 0, -0.35);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.84, 1.25, 24), clay("#f2e4ce"));
  stem.position.y = 0.62;
  stem.castShadow = true;
  stem.receiveShadow = true;

  const cap = new THREE.Mesh(
    new THREE.SphereGeometry(1.25, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.56),
    clay("#d9483b")
  );
  cap.position.y = 1.15;
  cap.castShadow = true;

  // White spots on mushroom cap
  for (const [sx, sy, sz, sr] of [
    [-0.55, 1.78, 0.68, 0.16],
    [0.45, 1.85, 0.62, 0.14],
    [0.05, 2.15, 0.25, 0.18],
    [-0.75, 1.52, 0.25, 0.13],
  ]) {
    const spot = new THREE.Mesh(new THREE.SphereGeometry(sr, 12, 10), clay("#fff7ea"));
    spot.position.set(sx, sy, sz);
    house.add(spot);
  }

  // Warm glowing doorway
  const door = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.24, 0.35, 6, 14),
    new THREE.MeshStandardMaterial({ color: "#ffcc66", emissive: "#ffaa33", emissiveIntensity: 0.7 })
  );
  door.position.set(-0.18, 0.36, 0.72);

  // Chimney
  const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.65, 12), clay("#8d6e63"));
  chimney.position.set(0.55, 1.95, -0.1);
  house.add(stem, cap, door, chimney);
  scene.add(house);

  // Rising clay heart from chimney
  const heart = new THREE.Group();
  const hMat = clay("#e03c3c");
  const h1 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), hMat);
  h1.position.set(-0.08, 0.08, 0);
  const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), hMat);
  h2.position.set(0.08, 0.08, 0);
  const h3 = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.26, 12), hMat);
  h3.rotation.z = Math.PI;
  h3.position.set(0, -0.06, 0);
  heart.add(h1, h2, h3);
  scene.add(heart);

  // Snail Postman
  const snail = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.75, 8, 18), clay("#e8cba8"));
  body.rotation.z = Math.PI / 2;
  body.position.set(0, 0.22, 0);
  body.castShadow = true;

  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 22, 18), clay("#c98a54"));
  shell.position.set(-0.15, 0.56, 0);
  shell.scale.set(1.05, 1.0, 0.82);
  shell.castShadow = true;

  // Blue postman cap
  const capDome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 12), clay("#3b6fa8"));
  capDome.position.set(0.45, 0.44, 0);
  const capVisor = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.04, 0.22), clay("#274d78"));
  capVisor.position.set(0.58, 0.4, 0);

  // Bug eyes
  for (const ez of [-0.09, 0.09]) {
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.24, 8), clay("#e8cba8"));
    stalk.position.set(0.48, 0.52, ez);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), clay("#ffffff"));
    eye.position.set(0.5, 0.65, ez);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), clay("#1c1816"));
    pupil.position.set(0.56, 0.65, ez);
    snail.add(stalk, eye, pupil);
  }
  snail.add(body, shell, capDome, capVisor);
  scene.add(snail);

  // Airmail envelope & red wax seal
  const env = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.04, 0.38), clay("#fff8ec"));
  env.position.set(0.48, 0.04, 0.65);
  env.castShadow = true;
  const seal = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.03, 16), clay("#c92a2a"));
  scene.add(env, seal);

  // Macro blurred-feel foreground grass silhouettes near lens
  for (let i = 0; i < 6; i++) {
    const blade = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.75, 6),
      clay(i % 2 === 0 ? "#4e7a38" : "#629248")
    );
    blade.position.set(-2.6 + i * 1.05, 0.2, 3.2);
    blade.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.25;
    scene.add(blade);
  }

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const q = Math.floor(s * 12) / 12;

      camera.position.set(-0.2 + smoothstep(0, 4.5, q) * 0.45, 1.35, 5.2);
      camera.lookAt(0.25, 0.72, 0);

      // Snail crawls to center
      const crawl = smoothstep(0.2, 2.5, q);
      snail.position.set(-2.15 + crawl * 1.85, Math.sin(q * 6) * 0.015, 0.35);

      // Red wax seal stamps onto envelope
      const stamp = smoothstep(2.4, 3.0, q);
      seal.position.set(0.48, 0.07 + (1 - stamp) * 0.7, 0.65);
      seal.scale.setScalar(0.6 + stamp * 0.4);

      // Chimney heart floats up
      const heartUp = smoothstep(3.4, 5.2, q);
      heart.visible = heartUp > 0.02;
      heart.position.set(2.2, 2.35 + heartUp * 1.15, -0.45);
      heart.scale.setScalar(0.3 + heartUp * 0.7);
      heart.rotation.y = q * 0.8;

      // Word-by-word serif caption
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 2.5);
        const p = smoothstep(t0, t0 + 0.35, s);
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 8}px)`;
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
