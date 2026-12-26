import * as THREE from "three";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const card = root.querySelector(".city-card");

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
  scene.background = new THREE.Color("#bce2f7");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 60);

  const sun = new THREE.DirectionalLight("#fff5e0", 2.3);
  sun.position.set(6, 11, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  scene.add(sun, new THREE.HemisphereLight("#e6f6ff", "#8a7e6e", 1.15));

  // Ground & roundabout
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 24),
    new THREE.MeshLambertMaterial({ color: "#b6d99c" })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  scene.add(ground);

  const roadRing = new THREE.Mesh(
    new THREE.RingGeometry(1.4, 2.35, 36),
    new THREE.MeshLambertMaterial({ color: "#5e6573" })
  );
  roadRing.rotation.x = -Math.PI / 2;
  roadRing.position.y = 0.01;
  roadRing.receiveShadow = true;
  scene.add(roadRing);

  // Radial avenues
  for (const rot of [0, Math.PI / 2]) {
    const ave = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 0.9),
      new THREE.MeshLambertMaterial({ color: "#5e6573" })
    );
    ave.rotation.x = -Math.PI / 2;
    ave.rotation.z = rot;
    ave.position.y = 0.008;
    ave.receiveShadow = true;
    scene.add(ave);
  }

  // Central plaza & fountain
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(1.38, 1.38, 0.08, 32),
    new THREE.MeshLambertMaterial({ color: "#e6dec8" })
  );
  plaza.position.y = 0.04;
  plaza.receiveShadow = true;
  const basin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.68, 0.74, 0.18, 20),
    new THREE.MeshLambertMaterial({ color: "#f5efe2" })
  );
  basin.position.y = 0.16;
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.58, 0.06, 20),
    new THREE.MeshStandardMaterial({ color: "#5bc4e6", roughness: 0.15 })
  );
  water.position.y = 0.24;
  const spire = new THREE.Mesh(
    new THREE.ConeGeometry(0.18, 0.55, 8),
    new THREE.MeshLambertMaterial({ color: "#f5efe2" })
  );
  spire.position.y = 0.5;
  scene.add(plaza, basin, water, spire);

  // Candy-colored low-poly townhouses
  const walls = ["#f5a68c", "#98d4bb", "#f7d788", "#b6b2e8", "#f7b5ca"];
  const roofs = ["#d95d43", "#3a7d6c", "#c9862c", "#5d5a9e"];
  const blocks = [
    [-2.8, -2.5, 1.1, 1.35, 1.0, 0],
    [-4.1, -2.2, 1.0, 1.05, 1.1, 1],
    [-2.5, -3.9, 1.2, 1.6, 0.95, 2],
    [2.8, -2.5, 1.15, 1.45, 1.0, 3],
    [4.1, -2.1, 0.95, 1.15, 1.0, 4],
    [2.6, -3.9, 1.1, 1.25, 1.0, 0],
    [-2.9, 2.7, 1.1, 1.5, 1.05, 1],
    [-4.2, 2.4, 1.0, 1.1, 0.95, 2],
    [2.8, 2.7, 1.15, 1.35, 1.0, 4],
    [4.2, 2.5, 1.0, 1.65, 1.05, 3],
  ];
  for (const [bx, bz, bw, bh, bd, idx] of blocks) {
    const bldg = new THREE.Mesh(
      new THREE.BoxGeometry(bw, bh, bd),
      new THREE.MeshLambertMaterial({ color: walls[idx % walls.length] })
    );
    bldg.position.set(bx, bh / 2, bz);
    bldg.castShadow = true;
    bldg.receiveShadow = true;
    const roof = new THREE.Mesh(
      new THREE.ConeGeometry(Math.max(bw, bd) * 0.78, 0.65, 4),
      new THREE.MeshLambertMaterial({ color: roofs[idx % roofs.length] })
    );
    roof.position.set(bx, bh + 0.32, bz);
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    scene.add(bldg, roof);
  }

  // Low-poly trees
  for (const [tx, tz] of [
    [-1.6, -1.9],
    [1.8, -1.8],
    [-1.7, 1.8],
    [1.7, 1.9],
    [-3.4, 1.4],
    [3.5, -1.3],
  ]) {
    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, 0.28, 6),
      new THREE.MeshLambertMaterial({ color: "#7a5438" })
    );
    trunk.position.set(tx, 0.14, tz);
    const foliage = new THREE.Mesh(
      new THREE.ConeGeometry(0.28, 0.65, 6),
      new THREE.MeshLambertMaterial({ color: "#5ba85a" })
    );
    foliage.position.set(tx, 0.52, tz);
    foliage.castShadow = true;
    scene.add(trunk, foliage);
  }

  // Time-lapse miniature cars orbiting roundabout
  const carColors = ["#e84855", "#f9c80e", "#3a86ff", "#ffffff", "#ff6b35"];
  const cars = carColors.map((c, i) => {
    const car = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.14, 0.38),
      new THREE.MeshLambertMaterial({ color: c })
    );
    car.castShadow = true;
    scene.add(car);
    return { mesh: car, offset: (i / carColors.length) * Math.PI * 2, radius: i % 2 === 0 ? 1.72 : 2.04 };
  });

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Camera swoop from 3/4 isometric to overhead
      const swoop = smoothstep(1.2, 4.4, s);
      camera.position.set(
        THREE.MathUtils.lerp(0.6, 0.0, swoop),
        THREE.MathUtils.lerp(4.8, 9.2, swoop),
        THREE.MathUtils.lerp(7.6, 2.8, swoop)
      );
      camera.lookAt(0, 0.2, 0);

      // Brisk time-lapse car orbits
      for (const c of cars) {
        const ang = c.offset + s * 1.45;
        c.mesh.position.set(Math.cos(ang) * c.radius, 0.1, Math.sin(ang) * c.radius);
        c.mesh.rotation.y = -ang;
      }

      // DOM tourism card
      const cardIn = smoothstep(4.0, 4.9, s);
      card.style.opacity = String(cardIn);
      card.style.transform = `translateY(${(1 - cardIn) * 14}px)`;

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
