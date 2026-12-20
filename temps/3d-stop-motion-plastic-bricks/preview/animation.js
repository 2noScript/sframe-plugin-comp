import * as THREE from "three";

const clamp = (v) => THREE.MathUtils.clamp(v, 0, 1);
const ease = (s, a, b) => {
  const p = clamp((s - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const sign = root.querySelector(".brick-sign");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#4e425c");
  scene.fog = new THREE.Fog("#4e425c", 10, 24);

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.05, 100);

  const key = new THREE.DirectionalLight("#fff2dd", 2.6);
  key.position.set(-5, 9, 6);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 26;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  scene.add(key, new THREE.HemisphereLight("#eef2ff", "#6a4838", 1.35));

  const materials = new Map();
  const abs = (color) => {
    if (!materials.has(color)) {
      materials.set(color, new THREE.MeshPhysicalMaterial({ color, roughness: 0.25, clearcoat: 0.65, clearcoatRoughness: 0.12 }));
    }
    return materials.get(color);
  };

  const mesh = (geo, mat, x = 0, y = 0, z = 0, parent = scene, cast = true) => {
    const m = new THREE.Mesh(geo, typeof mat === "string" ? abs(mat) : mat);
    m.position.set(x, y, z);
    m.castShadow = cast;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };

  // Wooden table + green baseplate with studs
  const tableMat = new THREE.MeshLambertMaterial({ color: "#9a5a2a" });
  mesh(new THREE.BoxGeometry(16, 0.24, 10), tableMat, 0, -0.16, 0, scene, false);
  mesh(new THREE.BoxGeometry(6.6, 0.22, 4.6), "#2ea82e", 0, 0.05, 0.25, scene, false);
  for (let x = 0; x < 12; x++) {
    for (let z = 0; z < 8; z++) {
      mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 12), "#38be38", -2.75 + x * 0.5, 0.19, -1.5 + z * 0.5, scene, false);
    }
  }

  // Upright black lettering board behind
  const board = new THREE.Group();
  board.position.set(1.6, 1.55, -1.35);
  scene.add(board);
  mesh(new THREE.BoxGeometry(3.2, 2.3, 0.16), "#1a1a1a", 0, 0, 0, board);
  const studColors = ["#d0201c", "#f2b81c", "#1e5ac8", "#2ea82e", "#f2f0ea"];
  const boardStuds = [];
  for (let i = 0; i < 15; i++) {
    const col = i % 5;
    const row = Math.floor(i / 5);
    const s = mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.12, 12), studColors[(i + row) % studColors.length], -1.0 + col * 0.5, 0.55 - row * 0.55, 0.12, board);
    s.rotation.x = Math.PI / 2;
    boardStuds.push(s);
  }

  // Bokeh dots in background
  const bokehGroup = new THREE.Group();
  scene.add(bokehGroup);
  for (let i = 0; i < 14; i++) {
    const bMat = new THREE.MeshBasicMaterial({ color: studColors[i % studColors.length], transparent: true, opacity: 0.35 });
    mesh(new THREE.SphereGeometry(0.28 + (i % 3) * 0.1, 14, 14), bMat, -5.5 + i * 0.85, 2.6 + (i % 4) * 0.65, -6.5 - (i % 3), bokehGroup, false);
  }

  // Robot bricks
  const robotGroup = new THREE.Group();
  scene.add(robotGroup);
  const brickSpecs = [
    [-0.62, 0.39, 0, 1.0, 0.38, 0.74, "#1e5ac8"],
    [0.62, 0.39, 0, 1.0, 0.38, 0.74, "#1e5ac8"],
    [-0.6, 0.84, 0, 0.68, 0.56, 0.6, "#d0201c"],
    [0.6, 0.84, 0, 0.68, 0.56, 0.6, "#d0201c"],
    [0, 1.52, 0, 1.84, 0.86, 0.78, "#1e5ac8"],
    [0, 2.39, 0, 1.14, 0.72, 0.72, "#f2f0ea"],
    [-1.2, 1.45, 0, 0.5, 0.66, 0.58, "#f2b81c"],
    [1.2, 1.45, 0, 0.5, 0.66, 0.58, "#f2b81c"],
  ];

  const parts = brickSpecs.map(([x, y, z, w, h, d, color]) => {
    const piece = new THREE.Group();
    piece.position.set(x, y, z);
    robotGroup.add(piece);
    mesh(new THREE.BoxGeometry(w, h, d), color, 0, 0, 0, piece);
    mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.11, 16), color, -w * 0.23, h * 0.5 + 0.05, 0, piece);
    mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.11, 16), color, w * 0.23, h * 0.5 + 0.05, 0, piece);
    return { piece, x, y, z };
  });

  // Smiley eyes + rocket flames
  for (const ex of [-0.22, 0.22]) {
    mesh(new THREE.BoxGeometry(0.14, 0.15, 0.04), "#1a1a1a", ex, 0.06, 0.37, parts[5].piece);
  }
  const flameMat = new THREE.MeshBasicMaterial({ color: "#ff7b1c", transparent: true, opacity: 0.9 });
  const flames = [-0.6, 0.6].map((fx) => {
    const cone = mesh(new THREE.ConeGeometry(0.24, 0.85, 12), flameMat, fx, 0.05, -0.3, robotGroup, false);
    cone.rotation.x = Math.PI;
    cone.visible = false;
    return cone;
  });

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const step = Math.floor(12 * t) / 12;

      parts.forEach(({ piece, x, y, z }, idx) => {
        const p = 1 - ease(step, 0.08 + idx * 0.34, 0.9 + idx * 0.42);
        piece.position.set(x + (idx % 2 ? 1 : -1) * 2.5 * p, y + 3.4 * p, z - 0.6 * p);
        piece.rotation.set(p * 0.75, p * 1.2, p * (-0.8 + idx * 0.22));
      });

      boardStuds.forEach((s, i) => {
        const sp = ease(step, 2.2 + i * 0.09, 2.6 + i * 0.09);
        s.position.z = 0.12 + (1 - sp) * 1.4;
        s.visible = sp > 0.02;
      });

      const hover = ease(t, 3.8, 4.4);
      robotGroup.position.y = hover * (0.35 + Math.sin(t * 7) * 0.06);
      robotGroup.rotation.z = hover * Math.sin(t * 3.5) * 0.04;
      flames.forEach((f, i) => {
        f.visible = hover > 0.1;
        f.scale.y = 0.7 + Math.abs(Math.sin(t * 18 + i)) * 0.6;
      });

      camera.position.set(4.5 - 1.1 * ease(t, 0.1, 5.8), 3.85, 9.4 - 0.8 * ease(t, 0.1, 5.8));
      camera.lookAt(0.2, 1.35, 0);

      const signP = ease(t, 4.5, 5.05);
      sign.style.transform = `translate(-50%, ${140 * (1 - signP)}px)`;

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
