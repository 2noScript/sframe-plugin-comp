import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const words = Array.from(root.querySelectorAll(".pearl-caption span"));

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#3b2854");
  scene.fog = new THREE.Fog("#5e3f78", 7, 22);

  const camera = new THREE.PerspectiveCamera(38, canvas.width / canvas.height, 0.1, 50);

  const key = new THREE.DirectionalLight("#ffe8f8", 1.8);
  key.position.set(-4, 6, 4);
  const rim = new THREE.DirectionalLight("#8ce8e8", 1.4);
  rim.position.set(4, 3, -5);
  scene.add(key, rim, new THREE.HemisphereLight("#f2b8e0", "#2f1b45", 1.1));

  // Twin pastel moons
  const moon1 = new THREE.Mesh(
    new THREE.SphereGeometry(1.1, 24, 20),
    new THREE.MeshBasicMaterial({ color: "#f6d8f0" })
  );
  moon1.position.set(-4.2, 4.4, -12);
  const moon2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.48, 20, 16),
    new THREE.MeshBasicMaterial({ color: "#b6f0f0" })
  );
  moon2.position.set(-2.3, 3.6, -12.5);
  scene.add(moon1, moon2);

  // Mother-of-pearl iridescent dunes
  const duneGeo = new THREE.PlaneGeometry(28, 18, 64, 48);
  duneGeo.rotateX(-Math.PI / 2);
  const pos = duneGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const y =
      Math.sin(x * 0.45 + z * 0.22) * 0.48 +
      Math.cos(x * 0.25 - z * 0.38) * 0.35;
    pos.setY(i, y);
  }
  duneGeo.computeVertexNormals();

  const pearlMat = new THREE.ShaderMaterial({
    uniforms: { seconds: { value: 0 } },
    vertexShader: `
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vec4 mv = viewMatrix * wp;
        vNormalView = normalize(normalMatrix * normal);
        vViewDir = normalize(-mv.xyz);
        gl_Position = projectionMatrix * mv;
      }
    `,
    fragmentShader: `
      uniform float seconds;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying vec3 vWorldPos;
      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewDir);
        float fres = pow(1.0 - max(0.0, dot(n, v)), 1.8);
        float wave = 0.5 + 0.5 * sin(vWorldPos.x * 0.6 + vWorldPos.z * 0.4 + seconds * 0.8);
        vec3 rose = vec3(0.95, 0.72, 0.88);
        vec3 lav = vec3(0.72, 0.61, 0.96);
        vec3 aqua = vec3(0.55, 0.91, 0.91);
        vec3 col = mix(lav, rose, wave);
        col = mix(col, aqua, fres * 0.75);
        gl_FragColor = vec4(col, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  const dunes = new THREE.Mesh(duneGeo, pearlMat);
  scene.add(dunes);

  // Flying Saucer
  const saucer = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.52, 0.22, 32),
    new THREE.MeshStandardMaterial({ color: "#e8f2ff", roughness: 0.18, metalness: 0.7 })
  );
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ color: "#8ce8e8", roughness: 0.1, emissive: "#3b8c9c", emissiveIntensity: 0.5 })
  );
  dome.position.y = 0.08;
  saucer.add(hull, dome);
  scene.add(saucer);

  // Tractor beam
  const beamMat = new THREE.MeshBasicMaterial({
    color: "#8ce8e8",
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(1.15, 3.0, 28, 1, true), beamMat);
  beam.position.y = -1.5;
  saucer.add(beam);

  // Crystal Tree sprouting on dune
  const tree = new THREE.Group();
  tree.position.set(0.55, 0.2, 0.2);
  const crystalMat = new THREE.MeshStandardMaterial({
    color: "#a8f5f5",
    emissive: "#5ec4d4",
    emissiveIntensity: 0.45,
    roughness: 0.12,
    metalness: 0.2,
  });
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.12, 1.15, 7), crystalMat);
  trunk.position.y = 0.55;
  tree.add(trunk);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const shard = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), crystalMat);
    shard.position.set(Math.cos(a) * 0.34, 1.05 + (i % 2) * 0.22, Math.sin(a) * 0.34);
    shard.scale.set(0.7, 1.4, 0.7);
    tree.add(shard);
  }
  const crown = new THREE.Mesh(new THREE.OctahedronGeometry(0.32, 0), crystalMat);
  crown.position.y = 1.45;
  crown.scale.set(0.8, 1.5, 0.8);
  tree.add(crown);
  scene.add(tree);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      pearlMat.uniforms.seconds.value = s;

      // Camera gentle tilt up
      const tilt = smoothstep(0.8, 3.5, s);
      camera.position.set(-0.4 + tilt * 0.35, 2.0 - tilt * 0.25, 6.2);
      camera.lookAt(0.25, 0.8 + tilt * 0.45, 0);

      // Saucer glide
      const fly = smoothstep(0, 2.4, s);
      saucer.position.set(-2.8 + fly * 3.35, 3.1 + Math.sin(s * 2.2) * 0.09, 0.2);
      saucer.rotation.y = s * 0.9;
      saucer.rotation.z = (1 - fly) * -0.14;

      // Tractor beam & crystal tree growth
      const beamOn = smoothstep(1.8, 2.5, s) * (1 - smoothstep(4.6, 5.4, s) * 0.55);
      beamMat.opacity = beamOn * 0.26;

      const grow = smoothstep(2.4, 4.3, s);
      tree.scale.setScalar(Math.max(0.001, grow));
      tree.rotation.y = s * 0.25;

      // Word-by-word serif captions
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 0);
        const p = smoothstep(t0, t0 + 0.35, s);
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 6}px)`;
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
