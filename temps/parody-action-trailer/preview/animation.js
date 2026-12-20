import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function makeSockTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f1efe9";
  ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = "#dc2626";
  ctx.fillRect(0, 24, 256, 22);
  ctx.fillStyle = "#1d4ed8";
  ctx.fillRect(0, 56, 256, 18);
  ctx.fillStyle = "#d97706";
  ctx.fillRect(0, 200, 256, 56);
  // Knit weave lines
  ctx.strokeStyle = "rgba(0,0,0,0.08)";
  ctx.lineWidth = 2;
  for (let x = 0; x < 256; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const narrationEl = root.querySelector("[data-narration]");
  const chromeEl = root.querySelector("[data-chrome]");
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
  scene.background = new THREE.Color("#140808");

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 80);
  camera.position.set(0, 0.2, 7.6);

  const keyLight = new THREE.DirectionalLight("#ffd8a8", 2.6);
  keyLight.position.set(-4, 5, 6);
  keyLight.castShadow = true;
  scene.add(keyLight);
  scene.add(new THREE.HemisphereLight("#ff9e64", "#1b1426", 1.2));

  // Fireball GLSL Shader Backdrop
  const fireMat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uClean: { value: 0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uClean;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        p.x *= 1.77;
        float r = length(p);
        float n = noise(p * 3.5 - vec2(0.0, uTime * 2.8)) * 0.55 + noise(p * 7.0 - vec2(uTime * 1.4, uTime * 3.5)) * 0.45;
        float heat = clamp(1.25 - r * 0.85 + n * 0.65, 0.0, 1.0);
        vec3 fireCol = mix(vec3(0.06, 0.02, 0.02), vec3(0.88, 0.22, 0.04), smoothstep(0.15, 0.55, heat));
        fireCol = mix(fireCol, vec3(1.0, 0.88, 0.32), smoothstep(0.6, 1.0, heat));

        // Clean sunny bubble backdrop for finale
        float rays = 0.5 + 0.5 * sin(atan(p.y, p.x) * 16.0 + uTime * 0.8);
        vec3 cleanCol = mix(vec3(0.18, 0.65, 0.88), vec3(0.55, 0.88, 0.98), 1.0 - r * 0.5) + rays * 0.08;
        gl_FragColor = vec4(mix(fireCol, cleanCol, uClean), 1.0);
      }
    `,
    depthWrite: false,
  });
  const bgPlane = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), fireMat);
  bgPlane.position.z = -3.5;
  scene.add(bgPlane);

  // 3D Hero Sock
  const sock = new THREE.Group();
  const sockMat = new THREE.MeshStandardMaterial({ map: makeSockTexture(), roughness: 0.78 });
  const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.42, 1.85, 24), sockMat);
  leg.position.y = 0.45;
  leg.castShadow = true;
  const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.85, 12, 20), sockMat);
  foot.rotation.z = Math.PI / 2;
  foot.position.set(0.42, -0.48, 0);
  foot.castShadow = true;
  sock.add(leg, foot);
  scene.add(sock);

  // Flying Ember / Bubble Particles
  const COUNT = 120;
  const posArr = new Float32Array(COUNT * 3);
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(posArr, 3));
  const pMat = new THREE.PointsMaterial({ color: "#ffb703", size: 0.14, transparent: true, opacity: 0.9 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const isFinale = t >= 4.0;
      fireMat.uniforms.uTime.value = t;
      fireMat.uniforms.uClean.value = isFinale ? 1.0 : 0.0;

      // Sock dramatic slow-mo tumble in fire -> upright proud pose in finale
      if (!isFinale) {
        sock.rotation.set(t * 1.1, t * 2.4, Math.sin(t * 1.6) * 0.35);
        sock.position.set(0, Math.sin(t * 2.2) * 0.15, 0);
        pMat.color.set("#ffb703");
        pMat.size = 0.13;
      } else {
        const fp = easeOut(clamp((t - 4.0) / 0.5));
        sock.rotation.set(0, (1 - fp) * 1.2 + Math.sin(t * 1.5) * 0.12, 0);
        sock.position.set(0, 0.25 + Math.sin(t * 2.5) * 0.08, 0);
        pMat.color.set("#ffffff");
        pMat.size = 0.22;
      }

      // Deterministic particles
      const attr = pGeo.attributes.position;
      for (let i = 0; i < COUNT; i++) {
        const angle = hash(i * 3.1) * Math.PI * 2;
        const speed = 0.8 + hash(i * 7.3) * 1.8;
        const life = (t * speed + hash(i * 11.7)) % 1;
        if (!isFinale) {
          const rad = life * 5.2;
          attr.setXYZ(i, Math.cos(angle) * rad, Math.sin(angle) * rad * 0.65, -0.5 + life * 2.5);
        } else {
          const bx = (hash(i * 5.1) - 0.5) * 9 + Math.sin(t * 2 + i) * 0.25;
          const by = -3.2 + life * 6.4;
          attr.setXYZ(i, bx, by, 0.4);
        }
      }
      attr.needsUpdate = true;

      // Camera shake on title slam (2.0s)
      const shake = t > 2.0 && t < 2.35 ? Math.sin(t * 55) * 0.08 * (1 - (t - 2.0) / 0.35) : 0;
      camera.position.set(shake, 0.2 + shake * 0.5, isFinale ? 7.2 : 7.6 - clamp(t / 4.0) * 0.7);
      camera.lookAt(0, 0, 0);

      // HUD choreography
      if (narrationEl) narrationEl.style.opacity = t < 1.9 ? "1" : "0";
      if (chromeEl) {
        const cp = easeOut(clamp((t - 2.0) / 0.3));
        chromeEl.style.opacity = t >= 2.0 && !isFinale ? String(cp) : "0";
        chromeEl.style.transform = `scale(${1.35 - cp * 0.35})`;
      }
      if (ctaEl) {
        ctaEl.style.opacity = isFinale ? String(easeOut(clamp((t - 4.1) / 0.4))) : "0";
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
