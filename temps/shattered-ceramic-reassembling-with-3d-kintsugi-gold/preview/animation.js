import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const words = Array.from(root.querySelectorAll(".kintsugi-caption span"));

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#16100c");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 40);

  const sun = new THREE.DirectionalLight("#ffe8c4", 2.6);
  sun.position.set(-4, 6, 3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  const rim = new THREE.DirectionalLight("#ffd980", 0.9);
  rim.position.set(4, 3, -3);
  scene.add(sun, rim, new THREE.HemisphereLight("#ffe4c4", "#1a110b", 0.9));

  // Dark walnut table
  const table = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({ color: "#2e1e14", roughness: 0.65, metalness: 0.05 })
  );
  table.rotation.x = -Math.PI / 2;
  table.receiveShadow = true;
  scene.add(table);

  // Base foot ring of bowl
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: "#24384d",
    roughness: 0.52,
    metalness: 0.08,
    side: THREE.DoubleSide,
  });
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.48, 0.16, 32), ceramicMat);
  foot.position.y = 0.08;
  foot.castShadow = true;
  scene.add(foot);

  // 8 ceramic bowl shards that reassemble
  const shards = [];
  const count = 8;
  for (let i = 0; i < count; i++) {
    const a0 = (i / count) * Math.PI * 2;
    const aLen = (Math.PI * 2) / count - 0.025;
    const geo = new THREE.SphereGeometry(1.05, 12, 10, a0, aLen, Math.PI * 0.48, Math.PI * 0.44);
    const mesh = new THREE.Mesh(geo, ceramicMat);
    mesh.castShadow = true;
    scene.add(mesh);

    const midA = a0 + aLen / 2;
    shards.push({
      mesh,
      sx: Math.cos(midA) * 1.45,
      sz: Math.sin(midA) * 1.45,
      sRotX: (i % 2 === 0 ? 1 : -1) * 0.45,
      sRotZ: (i % 3 === 0 ? 1 : -1) * 0.38,
    });
  }

  // 3D Kintsugi gold seams along cracks
  const goldMat = new THREE.MeshStandardMaterial({
    color: "#f5c542",
    emissive: "#d48b1a",
    emissiveIntensity: 0.45,
    roughness: 0.16,
    metalness: 0.92,
  });
  const seams = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const seam = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.022, 8, 18, Math.PI * 0.42),
      goldMat
    );
    seam.rotation.y = -a;
    seam.rotation.z = -Math.PI * 0.46;
    seam.position.y = 1.08;
    scene.add(seam);
    seams.push(seam);
  }

  // Green matcha tea rising inside restored bowl
  const teaMat = new THREE.MeshStandardMaterial({
    color: "#5d9e4a",
    roughness: 0.14,
    metalness: 0.05,
  });
  const tea = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.6, 0.1, 32), teaMat);
  scene.add(tea);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      const orbit = smoothstep(0.5, 5.2, s);
      camera.position.set(-0.4 + orbit * 0.8, 2.85 - orbit * 0.35, 4.7 - orbit * 0.5);
      camera.lookAt(0, 0.48, 0);

      // Shard reassembly (0.5s -> 2.4s)
      const assemble = smoothstep(0.5, 2.4, s);
      const lift = Math.sin(assemble * Math.PI) * 0.55;
      for (const sh of shards) {
        sh.mesh.position.set(
          sh.sx * (1 - assemble),
          1.08 + lift + (1 - assemble) * -0.92,
          sh.sz * (1 - assemble)
        );
        sh.mesh.rotation.set(
          sh.sRotX * (1 - assemble),
          0,
          sh.sRotZ * (1 - assemble)
        );
      }

      // Kintsugi gold seams illuminate (2.3s -> 3.4s)
      const goldIn = smoothstep(2.3, 3.3, s);
      goldMat.emissiveIntensity = 0.25 + goldIn * 0.65;
      seams.forEach((seam) => {
        seam.visible = goldIn > 0.02;
        seam.scale.setScalar(0.5 + goldIn * 0.5);
      });

      // Matcha tea rises (3.4s -> 4.6s)
      const teaIn = smoothstep(3.4, 4.6, s);
      tea.visible = teaIn > 0.02;
      tea.position.y = 0.3 + teaIn * 0.35;
      tea.scale.set(0.75 + teaIn * 0.25, 1, 0.75 + teaIn * 0.25);

      // Serif caption
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 3.5);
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
