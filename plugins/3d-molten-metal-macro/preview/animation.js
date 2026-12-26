import * as THREE from "three";

const clamp = (v) => THREE.MathUtils.clamp(v, 0, 1);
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
  const flashEl = root.querySelector("[data-flash]");
  const endEl = root.querySelector("[data-end]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const workshopBg = new THREE.Color("#1a0a04");
  const endBg = new THREE.Color("#080604");
  scene.background = workshopBg.clone();

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.05, 100);
  const key = new THREE.DirectionalLight("#fff0d4", 2.4);
  key.position.set(-4, 8, 6);
  key.castShadow = true;
  const moltenGlow = new THREE.PointLight("#ff7a18", 4.5, 10);
  moltenGlow.position.set(0, 1.2, 1.2);
  scene.add(key, moltenGlow, new THREE.HemisphereLight("#ffcf8a", "#2a1208", 1.1));

  const shaderMat = new THREE.ShaderMaterial({
    uniforms: {
      tint: { value: new THREE.Color("#ff7a18") },
      accent: { value: new THREE.Color("#fff4c8") },
      seconds: { value: 0 },
    },
    vertexShader: `
      varying vec3 vNormal;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 tint;
      uniform vec3 accent;
      uniform float seconds;
      varying vec3 vNormal;
      void main() {
        float pulse = 0.5 + 0.5 * sin(10.0 * vNormal.x + 6.0 * vNormal.y + seconds * 4.5);
        float core = pow(max(0.0, dot(vNormal, vec3(0.0, 0.35, 0.94))), 2.2);
        gl_FragColor = vec4(mix(tint, accent, 0.25 + pulse * 0.25 + core * 0.5), 1.0);
        #include <colorspace_fragment>
      }
    `,
  });

  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent = scene) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // Workshop props
  const workshopGroup = new THREE.Group();
  scene.add(workshopGroup);
  const darkMetal = new THREE.MeshStandardMaterial({ color: "#2a1810", roughness: 0.35, metalness: 0.7 });
  const tableMat = new THREE.MeshLambertMaterial({ color: "#5a2a12" });
  mesh(new THREE.BoxGeometry(14, 0.2, 8), tableMat, 0, -0.1, 0, workshopGroup);
  const crucible = mesh(new THREE.CylinderGeometry(1.42, 1.16, 0.42, 28), darkMetal, 0, 0.21, 0, workshopGroup);
  const pool = mesh(new THREE.CylinderGeometry(1.16, 1.16, 0.03, 28), shaderMat, 0, 0.43, 0, workshopGroup);
  const pour = mesh(new THREE.CylinderGeometry(0.055, 0.09, 2.5, 16), shaderMat, -0.45, 1.68, 0, workshopGroup);

  const ladle = new THREE.Group();
  ladle.position.set(-0.68, 2.95, 0);
  workshopGroup.add(ladle);
  mesh(new THREE.CylinderGeometry(0.52, 0.38, 0.26, 20), darkMetal, 0, 0, 0, ladle);
  mesh(new THREE.BoxGeometry(1.3, 0.09, 0.12), darkMetal, -0.9, 0.04, 0, ladle);

  const sparkMat = new THREE.MeshBasicMaterial({ color: "#ffd070" });
  const sparks = Array.from({ length: 24 }, (_, i) =>
    mesh(new THREE.SphereGeometry(0.025 + 0.035 * random(i), 8, 8), sparkMat, 0, 0, 0, workshopGroup)
  );

  // Finished mirror-polished gold ring
  const ringMat = new THREE.MeshPhysicalMaterial({
    color: "#e8b84a",
    metalness: 0.92,
    roughness: 0.12,
    clearcoat: 0.9,
    emissive: "#5a3204",
    emissiveIntensity: 0.35,
  });
  const ring = mesh(new THREE.TorusGeometry(0.86, 0.22, 28, 64), ringMat, 0, 1.65, 0);
  ring.visible = false;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      shaderMat.uniforms.seconds.value = t;

      const isEnd = t >= 3.85;
      workshopGroup.visible = !isEnd;
      ring.visible = isEnd;

      if (!isEnd) {
        scene.background.copy(workshopBg);
        const pourP = ease(t, 0.2, 3.2);
        ladle.rotation.z = -0.3 - 0.42 * pourP;
        pour.visible = t >= 0.2 && t <= 3.35;
        pool.scale.set(0.25 + 0.75 * pourP, 1, 0.25 + 0.75 * pourP);
        crucible.rotation.y = t * 0.2;
        moltenGlow.intensity = 3.5 + Math.sin(t * 14) * 1.2;

        sparks.forEach((sp, i) => {
          const f = (t * 1.45 + i * 0.17) % 1;
          const a = i * 2.39;
          sp.visible = t > 0.4 && t < 3.6;
          sp.position.set(-0.45 + f * Math.cos(a) * 1.9, 0.45 + Math.sin(f * Math.PI) * 1.05, f * Math.sin(a) * 1.4);
        });
        camera.position.set(3.4 - 0.6 * pourP, 2.55, 8.2 - 1.2 * pourP);
        camera.lookAt(0, 1.05, 0);
      } else {
        scene.background.copy(endBg);
        const spinP = t - 3.85;
        ring.position.y = 1.65 + Math.sin(t * 2.2) * 0.05;
        ring.rotation.set(0.35, spinP * 1.65, 0.18);
        moltenGlow.intensity = 2.0;
        camera.position.set(0, 1.85, 5.2);
        camera.lookAt(0, 1.5, 0);
      }

      // Flash transition around 3.75s - 4.05s
      const flash = t >= 3.65 && t <= 4.15 ? Math.sin(clamp((t - 3.65) / 0.5) * Math.PI) : 0;
      flashEl.style.opacity = String(flash);
      endEl.style.opacity = String(ease(t, 4.15, 4.75));

      renderer.render(scene, camera);
    },
    dispose() {
      const used = new Set();
      scene.traverse((o) => {
        o.geometry?.dispose();
        if (o.material) used.add(o.material);
      });
      for (const m of used) m.dispose();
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
