import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const lockup = root.querySelector(".deco-lockup");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#24070c");
  scene.fog = new THREE.Fog("#24070c", 6, 20);

  const camera = new THREE.PerspectiveCamera(42, canvas.width / canvas.height, 0.1, 50);

  const portalLight = new THREE.PointLight("#ffd07a", 5, 18);
  portalLight.position.set(0, 2.2, -10);
  const frontLight = new THREE.PointLight("#ffe6b8", 3.5, 12);
  frontLight.position.set(0, 2.6, 3.5);
  scene.add(portalLight, frontLight, new THREE.HemisphereLight("#ffdfaa", "#2a080e", 0.95));

  const marbleMat = new THREE.MeshStandardMaterial({ color: "#4a0e17", roughness: 0.22, metalness: 0.15 });
  const copperMat = new THREE.MeshStandardMaterial({ color: "#d98a4e", roughness: 0.22, metalness: 0.85 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: "#f4c87a",
    emissive: "#a86b1a",
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.85,
  });

  // Marble floor
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 28), marbleMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.z = -4;
  scene.add(floor);

  // Repeating Art Deco copper arches & backlit bottle shelves
  for (let i = 0; i < 6; i++) {
    const z = 1.5 - i * 2.2;
    for (const side of [-1, 1]) {
      const col = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.6, 0.28), copperMat);
      col.position.set(side * 2.35, 1.8, z);
      scene.add(col);

      // Backlit bottle shelf
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.06, 1.5), goldMat);
      shelf.position.set(side * 2.45, 1.35, z - 1.1);
      scene.add(shelf);
    }
    const arch = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.12, 10, 32, Math.PI), copperMat);
    arch.position.set(0, 2.4, z);
    scene.add(arch);
  }

  // Blazing golden arched doorway at end
  const portal = new THREE.Mesh(
    new THREE.CircleGeometry(1.8, 32),
    new THREE.MeshBasicMaterial({ color: "#ffe5a3" })
  );
  portal.position.set(0, 1.9, -11.5);
  scene.add(portal);

  // Foreground coupe glass & copper shaker
  const bar = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.9, 1.0), marbleMat);
  bar.position.set(0, 0.45, 1.8);
  scene.add(bar);

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.42, 14), goldMat);
  stem.position.set(0, 1.12, 1.8);
  const bowl = new THREE.Mesh(
    new THREE.ConeGeometry(0.32, 0.28, 24, 1, true),
    new THREE.MeshStandardMaterial({ color: "#fff8ee", roughness: 0.08, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
  );
  bowl.rotation.x = Math.PI;
  bowl.position.set(0, 1.44, 1.8);
  const liquid = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.06, 0.16, 20),
    new THREE.MeshStandardMaterial({ color: "#ffb833", emissive: "#c97410", emissiveIntensity: 0.45, roughness: 0.15 })
  );
  liquid.position.set(0, 1.38, 1.8);
  const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), new THREE.MeshStandardMaterial({ color: "#d92638", roughness: 0.15 }));
  cherry.position.set(0.04, 1.48, 1.8);
  scene.add(stem, bowl, liquid, cherry);

  // Copper shaker
  const shaker = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.55, 20), copperMat);
  shaker.position.set(0.45, 1.92, 1.8);
  scene.add(shaker);

  // Golden pour stream
  const stream = new THREE.Mesh(
    new THREE.CylinderGeometry(0.022, 0.015, 0.48, 10),
    new THREE.MeshBasicMaterial({ color: "#ffd266" })
  );
  stream.position.set(0.14, 1.65, 1.8);
  stream.rotation.z = 0.25;
  scene.add(stream);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      const pour = Math.sin(clamp01(s / 2.2) * Math.PI);
      shaker.rotation.z = 0.25 + pour * 0.85;
      stream.visible = s > 0.3 && s < 2.0;

      const pullback = smoothstep(2.0, 5.0, s);
      camera.position.set(0, 1.75 + pullback * 0.25, 3.6 + pullback * 2.4);
      camera.lookAt(0, 1.55 + pullback * 0.25, -4);

      const lockIn = smoothstep(4.0, 5.0, s);
      lockup.style.opacity = String(lockIn);
      lockup.style.transform = `translateY(${(1 - lockIn) * 14}px)`;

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
