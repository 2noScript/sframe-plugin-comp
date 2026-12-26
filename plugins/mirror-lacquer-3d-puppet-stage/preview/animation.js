import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function lacquer(color) {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.14,
    metalness: 0.15,
  });
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const copy = root.querySelector(".puppet-copy");

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#1a1538");
  scene.fog = new THREE.Fog("#1a1538", 8, 22);

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 45);

  const warmL = new THREE.PointLight("#ffb84d", 4.5, 14);
  warmL.position.set(0, 2.5, 1.5);
  const rimL = new THREE.DirectionalLight("#9cb8ff", 1.2);
  rimL.position.set(-4, 5, -3);
  scene.add(warmL, rimL, new THREE.HemisphereLight("#ffe4b5", "#0e1833", 0.9));

  // Mirror lake
  const lake = new THREE.Mesh(
    new THREE.PlaneGeometry(26, 22),
    new THREE.MeshStandardMaterial({ color: "#0e1833", roughness: 0.08, metalness: 0.65 })
  );
  lake.rotation.x = -Math.PI / 2;
  scene.add(lake);

  // Water Pavilion (Thủy Đình)
  const pav = new THREE.Group();
  pav.position.set(0, 0, -2.8);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.2, 0.18), lacquer("#5c2614"));
  screen.position.y = 1.1;
  const roof1 = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.25, 1.8), lacquer("#a92622"));
  roof1.position.y = 2.3;
  const roof2 = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.35, 1.4), lacquer("#a92622"));
  roof2.position.y = 2.75;
  const ridge = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 0.18), lacquer("#f5c542"));
  ridge.position.y = 2.98;
  pav.add(screen, roof1, roof2, ridge);

  // Hanging amber lanterns
  const lanternMat = new THREE.MeshBasicMaterial({ color: "#ffd270" });
  const lanterns = [];
  for (const lx of [-2.3, -1.15, 1.15, 2.3]) {
    const lan = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), lanternMat);
    lan.position.set(lx, 1.95, 0.85);
    lan.scale.set(0.85, 1.2, 0.85);
    pav.add(lan);
    lanterns.push({ mesh: lan, baseX: lx });
  }
  scene.add(pav);

  // Angler puppet in conical hat (left)
  const angler = new THREE.Group();
  angler.position.set(-1.65, 0, 0.4);
  const robe = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 0.65, 16), lacquer("#2e5fa8"));
  robe.position.y = 0.32;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), lacquer("#f2c89c"));
  head.position.y = 0.78;
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.22, 20), lacquer("#e8c878"));
  hat.position.y = 0.95;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 1.6, 8), lacquer("#8c5828"));
  rod.rotation.z = -0.85;
  rod.position.set(0.65, 0.82, 0);
  angler.add(robe, head, hat, rod);
  scene.add(angler);

  // Golden Dragon puppet (center)
  const dragon = new THREE.Group();
  const dragonMat = lacquer("#f5c542");
  const segs = [];
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(new THREE.SphereGeometry(0.22 - i * 0.02, 16, 14), dragonMat);
    dragon.add(seg);
    segs.push(seg);
  }
  const dHead = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.28, 0.42), dragonMat);
  dragon.add(dHead);
  scene.add(dragon);

  // Sparkling water spout spheres
  const droplets = [];
  const dropMat = new THREE.MeshBasicMaterial({ color: "#b8ecff" });
  for (let i = 0; i < 8; i++) {
    const d = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), dropMat);
    scene.add(d);
    droplets.push(d);
  }

  // Leaping Red Carp (right)
  const carp = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.34, 8, 14), lacquer("#e84838"));
  carp.rotation.z = Math.PI / 2;
  scene.add(carp);

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      const dolly = smoothstep(3.2, 5.2, s);
      camera.position.set(Math.sin(s * 0.4) * 0.25, 1.65 - dolly * 0.15, 6.4 - dolly * 0.9);
      camera.lookAt(0, 0.9, -0.5);

      lanterns.forEach((l, i) => {
        l.mesh.position.x = l.baseX + Math.sin(s * 2 + i) * 0.04;
      });

      // Dragon rises & undulates
      const dRise = smoothstep(0.6, 2.4, s);
      const baseY = -0.6 + dRise * 1.1;
      dHead.position.set(0, baseY + 0.55 + Math.sin(s * 3.5) * 0.12, 0.3);
      segs.forEach((seg, i) => {
        seg.position.set(
          Math.sin(s * 3.5 - i * 0.6) * 0.25,
          baseY + 0.3 - i * 0.16 + Math.cos(s * 3.5 - i * 0.5) * 0.1,
          -i * 0.22
        );
      });

      // Water spout arc
      const spoutOn = s > 1.6 && s < 3.8;
      droplets.forEach((d, i) => {
        d.visible = spoutOn;
        if (spoutOn) {
          const p = ((s * 1.4 + i / droplets.length) % 1);
          d.position.set(p * 0.9, baseY + 0.55 + Math.sin(p * Math.PI) * 0.75, 0.45 + p * 0.5);
        }
      });

      // Red carp leap (2.6s -> 4.2s)
      const leap = clamp01((s - 2.6) / 1.5);
      carp.visible = leap > 0 && leap < 1;
      carp.position.set(1.5 - leap * 1.1, -0.15 + Math.sin(leap * Math.PI) * 1.35, 0.55);
      carp.rotation.z = 0.7 - leap * 1.4;

      const copyIn = smoothstep(4.0, 4.9, s);
      copy.style.opacity = String(copyIn);
      copy.style.transform = `translateY(${(1 - copyIn) * 14}px)`;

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
