import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function makeSignTexture() {
  const c = document.createElement("canvas");
  c.width = 320;
  c.height = 72;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#8E1F1F";
  ctx.fillRect(0, 0, 320, 72);
  ctx.strokeStyle = "#F6E7C8";
  ctx.lineWidth = 3;
  ctx.strokeRect(4, 4, 312, 64);
  ctx.fillStyle = "#F6E7C8";
  ctx.font = "900 32px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ALLEY PHO", 160, 37);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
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
  scene.background = new THREE.Color("#14172b");
  scene.fog = new THREE.Fog("#14172b", 12, 32);

  const camera = new THREE.PerspectiveCamera(38, canvas.width / canvas.height, 0.1, 80);

  scene.add(new THREE.HemisphereLight("#3b4478", "#181420", 1.15));
  const shopLight = new THREE.PointLight("#ffcf80", 18, 14, 1.4);
  shopLight.position.set(0, 2.2, 1.4);
  shopLight.castShadow = true;
  shopLight.shadow.mapSize.set(1024, 1024);
  scene.add(shopLight);

  const matte = (color, roughness = 0.85) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.04 });

  // Wet/warm street ground
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(36, 24), matte("#1d2038", 0.45));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Sidewalk curb
  const sidewalk = new THREE.Mesh(new THREE.BoxGeometry(16, 0.16, 4.5), matte("#383a54"));
  sidewalk.position.set(0, 0.08, -1.2);
  sidewalk.receiveShadow = true;
  scene.add(sidewalk);

  // Corner Shop Building
  const shop = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.8, 2.6), matte("#E89A5A"));
  wall.position.set(0, 1.4, -1.8);
  wall.castShadow = true;
  wall.receiveShadow = true;
  shop.add(wall);

  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.7, 1.1, 4), matte("#B8492E"));
  roof.rotation.y = Math.PI / 4;
  roof.position.set(0, 3.3, -1.8);
  roof.castShadow = true;
  shop.add(roof);

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.65, 0.15),
    new THREE.MeshStandardMaterial({ map: makeSignTexture(), roughness: 0.45 })
  );
  sign.position.set(0, 2.55, -0.45);
  shop.add(sign);

  // Glowing OPEN neon bar
  const neon = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.3, 0.08),
    new THREE.MeshBasicMaterial({ color: "#FF7FB0" })
  );
  neon.position.set(1.4, 1.85, -0.46);
  shop.add(neon);

  // Orange cat perched on roof ridge
  const cat = new THREE.Group();
  const catBody = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), matte("#D9894A"));
  catBody.scale.set(1.2, 0.9, 0.9);
  const catHead = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), matte("#D9894A"));
  catHead.position.set(0.2, 0.16, 0);
  cat.add(catBody, catHead);
  cat.position.set(-0.5, 3.82, -1.6);
  shop.add(cat);
  scene.add(shop);

  // Neighboring city blocks
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const h = 3.2 + hash(i * 11) * 3.0;
    const b = new THREE.Mesh(new THREE.BoxGeometry(2.5, h, 2.8), matte("#232744"));
    b.position.set(i * 2.8, h / 2, -2.6);
    b.receiveShadow = true;
    scene.add(b);
  }

  // String lanterns across the street
  const lanternMat = new THREE.MeshBasicMaterial({ color: "#FFD47A" });
  const lanterns = [];
  for (let i = -5; i <= 5; i++) {
    const l = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), lanternMat);
    l.position.set(i * 0.95, 3.7 - Math.cos(i * 0.25) * 0.35, 0.8);
    scene.add(l);
    lanterns.push(l);
  }

  // Long queue of stylized customers wrapping around the corner
  const queueColors = ["#E0574A", "#5DA9E9", "#F7B23B", "#73C883", "#B983FF", "#F59AA8"];
  const customers = [];
  for (let i = 0; i < 14; i++) {
    const cg = new THREE.Group();
    const col = queueColors[i % queueColors.length];
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.48, 8, 12), matte(col));
    body.position.y = 0.52;
    body.castShadow = true;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), matte("#F3C8A0"));
    head.position.y = 0.98;
    head.castShadow = true;
    cg.add(body, head);

    const x = i < 7 ? -0.4 - i * 0.72 : -4.8;
    const z = i < 7 ? 0.5 : 0.5 + (i - 6) * 0.72;
    cg.position.set(x, 0.16, z);
    scene.add(cg);
    customers.push({ cg, phase: i * 0.8 });
  }

  // Delivery scooter zooming across the street
  const scooter = new THREE.Group();
  const scBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.38), matte("#E0574A"));
  scBody.position.y = 0.38;
  const scRider = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.4, 8, 12), matte("#3AA0F0"));
  scRider.position.set(-0.05, 0.82, 0);
  const headlight = new THREE.Mesh(
    new THREE.ConeGeometry(0.22, 1.4, 12),
    new THREE.MeshBasicMaterial({ color: "#FFF2B2", transparent: true, opacity: 0.45 })
  );
  headlight.rotation.z = -Math.PI / 2;
  headlight.position.set(1.1, 0.42, 0);
  scooter.add(scBody, scRider, headlight);
  scooter.position.set(-9, 0.05, 2.3);
  scene.add(scooter);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Queue customers bob & shuffle forward slightly
      for (const c of customers) {
        c.cg.position.y = 0.16 + Math.abs(Math.sin(t * 3.8 + c.phase)) * 0.05;
      }

      // Delivery scooter zooms left -> right (1.5s - 3.6s)
      const scP = clamp((t - 1.5) / 2.0);
      scooter.position.x = -9 + scP * 18;

      // Lanterns gentle sway
      for (let i = 0; i < lanterns.length; i++) {
        lanterns[i].position.x = i * 0.95 - 4.75 + Math.sin(t * 2 + i) * 0.04;
      }

      // Cat tail/head bob on roof
      cat.rotation.z = Math.sin(t * 2.2) * 0.05;

      // Camera choreography: counter close-up -> pull back to wide queue -> swoop up to roof cat & lanterns
      if (t < 1.8) {
        const p = easeInOut(clamp(t / 1.8));
        camera.position.set(-p * 1.4, 1.4 + p * 0.8, 4.6 + p * 4.5);
        camera.lookAt(-p * 1.2, 1.2, -0.4);
      } else if (t < 4.0) {
        const p = easeInOut(clamp((t - 1.8) / 2.2));
        camera.position.set(-1.4 - p * 1.2, 2.2 + p * 1.6, 9.1 + p * 2.2);
        camera.lookAt(-1.2 + p * 0.6, 1.2 + p * 0.6, -0.6);
      } else {
        const p = easeInOut(clamp((t - 4.0) / 1.8));
        camera.position.set(-2.6 + p * 2.1, 3.8 + p * 0.6, 11.3 - p * 4.5);
        camera.lookAt(-0.5, 1.8 + p * 1.6, -1.2);
      }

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
