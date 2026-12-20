import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function makeJellyMaterial(colorHex, accentHex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      tint: { value: new THREE.Color(colorHex) },
      accent: { value: new THREE.Color(accentHex) },
    },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: `
      uniform vec3 tint;
      uniform vec3 accent;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float fresnel = pow(1.0 - max(0.0, dot(n, v)), 2.2);
        vec3 lightDir = normalize(vec3(-0.45, 0.65, 0.72));
        vec3 halfVec = normalize(lightDir + v);
        float spec = pow(max(0.0, dot(n, halfVec)), 36.0);
        vec3 col = mix(tint, accent, fresnel * 0.65) + vec3(1.0) * spec * 0.75;
        float alpha = clamp(0.62 + fresnel * 0.3 + spec * 0.25, 0.0, 0.96);
        gl_FragColor = vec4(col, alpha);
        #include <colorspace_fragment>
      }
    `,
    transparent: true,
    depthWrite: true,
  });
}

function buildGummyBear(mat) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.34, 8, 16), mat);
  body.position.y = 0.44;
  body.castShadow = true;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.27, 20, 16), mat);
  head.position.y = 0.92;
  head.castShadow = true;
  const earL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), mat);
  earL.position.set(-0.2, 1.14, 0);
  const earR = earL.clone();
  earR.position.x = 0.2;
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 10), mat);
  snout.position.set(0, 0.88, 0.24);
  g.add(body, head, earL, earR, snout);
  return g;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const titleEl = root.querySelector("[data-letters]");
  const pillEl = root.querySelector(".jelly-pill");

  const text = titleEl.textContent || "";
  titleEl.textContent = "";
  const letters = Array.from(text).map((ch) => {
    const sp = document.createElement("span");
    sp.textContent = ch === " " ? "\u00A0" : ch;
    titleEl.appendChild(sp);
    return sp;
  });

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#a56fa7");
  scene.fog = new THREE.Fog("#a56fa7", 8, 18);

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 40);

  const key = new THREE.DirectionalLight("#fff0dd", 2.4);
  key.position.set(-4, 7, 5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.bias = -0.001;
  const rim = new THREE.DirectionalLight("#d9f0ff", 1.2);
  rim.position.set(4, 4, -4);
  const hemi = new THREE.HemisphereLight("#ffeaf6", "#6a3a6d", 1.1);
  scene.add(key, rim, hemi);

  // Glossy candy studio floor
  const floorMat = new THREE.MeshStandardMaterial({
    color: "#be84bb",
    roughness: 0.18,
    metalness: 0.08,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Materials
  const peachMat = makeJellyMaterial("#ff7b6b", "#ffe3c2");
  const berryMat = makeJellyMaterial("#e04882", "#ffc2dc");
  const citrusMat = makeJellyMaterial("#ffc83d", "#fff6b8");
  const mintMat = makeJellyMaterial("#56d9a8", "#d4fff0");

  // Translucent Jelly Cubes
  const cubes = [];
  const cubeSpecs = [
    [-2.4, 0.45, -1.6, 0.85, mintMat, 0.2],
    [2.5, 0.55, -1.9, 1.0, berryMat, 1.4],
    [-1.7, 0.38, -2.5, 0.72, citrusMat, 2.6],
    [1.6, 0.4, -2.6, 0.75, mintMat, 3.8],
  ];
  for (const [x, y, z, sz, mat, phase] of cubeSpecs) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    scene.add(m);
    cubes.push({ mesh: m, baseY: y, phase });
  }

  // Gummy Bears
  const bearLeft = buildGummyBear(berryMat);
  bearLeft.position.set(-1.75, 0, 0.2);
  bearLeft.rotation.y = 0.45;
  const bearRight = buildGummyBear(citrusMat);
  bearRight.position.set(1.75, 0, 0.35);
  bearRight.rotation.y = -0.45;
  scene.add(bearLeft, bearRight);

  // Hero Peach Gummy Ring
  const ringGroup = new THREE.Group();
  const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.31, 24, 48), peachMat);
  ringMesh.castShadow = true;
  ringGroup.add(ringMesh);
  scene.add(ringGroup);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Camera smooth dolly in
      const dolly = smoothstep(2.4, 4.8, s);
      camera.position.set(Math.sin(s * 0.45) * 0.35, 2.15 - dolly * 0.25, 6.4 - dolly * 1.15);
      camera.lookAt(0, 0.68, 0);

      // Cubes gentle wobble
      for (const c of cubes) {
        const sy = 1 + Math.sin(s * 4.2 + c.phase) * 0.09;
        const sxz = 1 / Math.sqrt(sy);
        c.mesh.scale.set(sxz, sy, sxz);
        c.mesh.position.y = c.baseY * sy;
        c.mesh.rotation.y = s * 0.3 + c.phase;
      }

      // Gummy bears hop with squash & stretch
      for (const [bear, phase] of [
        [bearLeft, 0],
        [bearRight, 1.3],
      ]) {
        const hop = Math.abs(Math.sin(s * 3.2 + phase));
        const sy = 0.88 + hop * 0.22;
        const sxz = 1 / Math.sqrt(sy);
        bear.position.y = hop * 0.55;
        bear.scale.set(sxz, sy, sxz);
      }

      // Hero peach gummy ring rolls & bounces to center (1.1s -> 3.0s)
      const rollIn = smoothstep(0.9, 2.7, s);
      const xPos = -4.2 * (1 - rollIn);
      const bounceEnv = Math.max(0, 1 - Math.abs(s - 2.65) * 0.75);
      const ringHop = s < 2.7 ? Math.abs(Math.sin(rollIn * Math.PI * 2.5)) * (1 - rollIn * 0.5) * 0.9 : 0;
      const wobble = s >= 2.65 ? Math.exp(-(s - 2.65) * 2.2) * Math.sin((s - 2.65) * 14) * 0.16 : 0;
      const rsy = 1 + wobble + bounceEnv * 0.04;
      const rsxz = 1 / Math.sqrt(Math.max(0.5, rsy));

      ringGroup.position.set(xPos, 1.05 + ringHop, 0.25);
      ringGroup.rotation.z = -(1 - rollIn) * 4.2;
      ringGroup.rotation.y = Math.sin(s * 1.2) * 0.22;
      ringGroup.scale.set(rsxz, rsy, rsxz);

      // DOM hopping letters & pill
      letters.forEach((sp, idx) => {
        const start = 3.5 + idx * 0.06;
        const p = clamp01((s - start) / 0.38);
        const hopY = Math.sin(p * Math.PI) * -14;
        sp.style.opacity = String(smoothstep(start - 0.05, start + 0.15, s));
        sp.style.transform = `translateY(${hopY}px) scale(${0.85 + p * 0.15})`;
      });
      const pillIn = smoothstep(4.2, 4.9, s);
      pillEl.style.opacity = String(pillIn);
      pillEl.style.transform = `translateY(${(1 - pillIn) * 10}px)`;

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
