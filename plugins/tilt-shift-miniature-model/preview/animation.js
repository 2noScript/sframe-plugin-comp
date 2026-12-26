import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function makeAwningTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext("2d");
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 === 0 ? "#dc2626" : "#f8fafc";
    ctx.fillRect(i * 32, 0, 32, 64);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNeonTex() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 72;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1b1426";
  ctx.fillRect(0, 0, 256, 72);
  ctx.font = "900 42px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#ff5e7e";
  ctx.shadowColor = "#ff5e7e";
  ctx.shadowBlur = 14;
  ctx.fillText("PIZZA", 128, 38);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const cardEl = root.querySelector("[data-card]");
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
  scene.fog = new THREE.Fog("#14172b", 11, 28);

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 60);

  scene.add(new THREE.HemisphereLight("#4a5588", "#1a1420", 1.1));
  const ovenLight = new THREE.PointLight("#ff8c3a", 22, 12, 1.4);
  ovenLight.position.set(0, 1.1, 0.4);
  ovenLight.castShadow = true;
  ovenLight.shadow.mapSize.set(1024, 1024);
  scene.add(ovenLight);

  const matte = (color, roughness = 0.85) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });

  // Cobblestone street
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(30, 20), matte("#26293f", 0.55));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  // Miniature Pizzeria facade
  const shop = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.9, 2.4), matte("#e9c496"));
  shop.position.set(0, 1.45, -1.6);
  shop.castShadow = true;
  shop.receiveShadow = true;
  scene.add(shop);

  // Red & white awning
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(4.2, 0.25, 1.1),
    new THREE.MeshStandardMaterial({ map: makeAwningTex(), roughness: 0.7 })
  );
  awning.position.set(0, 2.25, 0.05);
  awning.rotation.x = 0.28;
  awning.castShadow = true;
  scene.add(awning);

  // Neon PIZZA sign
  const neon = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.48, 0.12),
    new THREE.MeshBasicMaterial({ map: makeNeonTex() })
  );
  neon.position.set(0, 2.8, -0.35);
  scene.add(neon);

  // Glowing Wood-Fired Oven Dome inside
  const oven = new THREE.Mesh(new THREE.SphereGeometry(1.05, 24, 16), matte("#9c4228"));
  oven.position.set(0, 0.9, -0.5);
  oven.castShadow = true;
  scene.add(oven);

  const fireShader = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `
      varying vec2 vUv; uniform float uTime;
      void main() {
        float g = smoothstep(0.95, 0.1, length(vUv - vec2(0.5, 0.35)));
        float flicker = 0.85 + 0.15 * sin(uTime * 12.0 + vUv.x * 8.0);
        vec3 col = mix(vec3(0.45, 0.08, 0.02), vec3(1.0, 0.85, 0.28), g * flicker);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const ovenMouth = new THREE.Mesh(new THREE.CircleGeometry(0.48, 24, 0, Math.PI), fireShader);
  ovenMouth.position.set(0, 0.72, 0.56);
  scene.add(ovenMouth);

  // Miniature sidewalk tables
  for (const tx of [-1.5, 1.5]) {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.08, 16), matte("#f8fafc"));
    tbl.position.set(tx, 0.52, 1.25);
    tbl.castShadow = true;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.52, 10), matte("#334155"));
    leg.position.set(tx, 0.26, 1.25);
    scene.add(tbl, leg);
  }

  // String lights
  const bulbMat = new THREE.MeshBasicMaterial({ color: "#ffe29a" });
  for (let i = -4; i <= 4; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), bulbMat);
    b.position.set(i * 0.85, 3.2 - Math.cos(i * 0.3) * 0.25, 0.9);
    scene.add(b);
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      fireShader.uniforms.uTime.value = t;
      ovenLight.intensity = 20 + Math.sin(t * 11) * 2.5;

      // Continuous miniature bird's-eye dive into the oven mouth
      const dive = easeInOut(clamp(t / 4.8));
      camera.position.set(
        Math.sin(t * 0.6) * (1 - dive) * 0.4,
        4.6 - dive * 3.55,
        9.4 - dive * 6.4
      );
      camera.lookAt(0, 0.85, 0.2);

      if (cardEl) {
        cardEl.style.opacity = String(clamp((t - 4.2) / 0.5));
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
