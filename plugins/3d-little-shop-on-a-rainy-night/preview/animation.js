import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function makeRoofTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#B8492E";
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = "#7D2C1B";
  ctx.lineWidth = 2.5;
  for (let y = 0; y < 140; y += 18) {
    const off = (y / 18) % 2 === 0 ? 0 : 14;
    for (let x = -14; x < 270; x += 28) {
      ctx.beginPath();
      ctx.arc(x + off, y, 14, 0, Math.PI);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeSignTexture() {
  const c = document.createElement("canvas");
  c.width = 360;
  c.height = 80;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#8E1F1F";
  ctx.fillRect(0, 0, 360, 80);
  ctx.strokeStyle = "#F6E7C8";
  ctx.lineWidth = 3;
  ctx.strokeRect(5, 5, 350, 70);
  ctx.fillStyle = "#F6E7C8";
  ctx.font = "900 34px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("ALLEY PHO", 180, 42);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeNeonTexture(nLit) {
  const c = document.createElement("canvas");
  c.width = 180;
  c.height = 64;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#1E162B";
  ctx.fillRect(0, 0, 180, 64);
  ctx.font = "900 40px system-ui, sans-serif";
  ctx.textBaseline = "middle";
  const letters = ["O", "P", "E", "N"];
  for (let i = 0; i < 4; i++) {
    const on = i < 3 || nLit;
    ctx.fillStyle = on ? "#FF7FB0" : "#5A2A4A";
    ctx.shadowColor = on ? "#FF7FB0" : "transparent";
    ctx.shadowBlur = on ? 14 : 0;
    ctx.fillText(letters[i], 22 + i * 36, 34);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const rainCanvas = root.querySelector("[data-rain]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const rctx = rainCanvas?.getContext("2d");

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
  scene.background = new THREE.Color("#141628");
  scene.fog = new THREE.Fog("#141628", 10, 26);

  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, 0.1, 60);
  camera.position.set(0, 0.85, 9.2);

  // Cool night ambient + warm interior point light
  scene.add(new THREE.HemisphereLight("#2A2F58", "#0E1020", 0.9));
  const shopLight = new THREE.PointLight("#FFD28A", 14, 10, 1.5);
  shopLight.position.set(0, 1.65, 0.4);
  shopLight.castShadow = true;
  shopLight.shadow.mapSize.set(1024, 1024);
  scene.add(shopLight);

  const matte = (color, roughness = 0.85) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness: 0.05 });

  // Distant night buildings with lit windows
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const h = 4.5 + hash(i * 7) * 3.5;
    const bldg = new THREE.Mesh(new THREE.BoxGeometry(2.4, h, 2.2), matte("#1E2140"));
    bldg.position.set(i * 2.55, h / 2 - 1.2, -3.5);
    scene.add(bldg);
    for (let wy = 0; wy < 3; wy++) {
      if (hash(i * 13 + wy) > 0.4) {
        const win = new THREE.Mesh(
          new THREE.PlaneGeometry(0.35, 0.45),
          new THREE.MeshBasicMaterial({ color: "#E8C878" })
        );
        win.position.set(i * 2.55 + (wy - 1) * 0.45, 0.8 + wy * 0.85, -2.38);
        scene.add(win);
      }
    }
  }

  // Shop Diorama Group (also cloned/flipped for wet road reflection!)
  function buildShop(isReflection) {
    const g = new THREE.Group();

    // Warm interior room
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.6, 0.16), matte("#E89A5A"));
    backWall.position.set(0, 1.1, -1.2);
    backWall.receiveShadow = !isReflection;
    g.add(backWall);

    const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 2.4), matte("#D88246"));
    sideL.position.set(-2.15, 1.1, -0.05);
    g.add(sideL);

    const sideR = new THREE.Mesh(new THREE.BoxGeometry(0.16, 2.6, 2.4), matte("#3F6B62"));
    sideR.position.set(2.15, 1.1, -0.05);
    g.add(sideR);

    // Ceiling & hanging warm lamp
    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.16, 2.4), matte("#5A3020"));
    ceiling.position.set(0, 2.42, -0.05);
    g.add(ceiling);

    const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.25, 16), matte("#FFD9A0"));
    lampShade.position.set(0, 2.08, 0.15);
    g.add(lampShade);

    // Red-tiled roof
    const roofTex = makeRoofTexture();
    const roof = new THREE.Mesh(
      new THREE.BoxGeometry(5.1, 0.85, 2.9),
      new THREE.MeshStandardMaterial({ map: roofTex, roughness: 0.75 })
    );
    roof.position.set(0, 2.85, 0.05);
    roof.rotation.x = 0.22;
    if (!isReflection) roof.castShadow = true;
    g.add(roof);

    // Burgundy shop sign
    const signTex = makeSignTexture();
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(3.1, 0.65, 0.14),
      new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5 })
    );
    sign.position.set(0, 2.38, 1.25);
    g.add(sign);

    // Wooden counter
    const counter = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.85, 0.65), matte("#5A3020"));
    counter.position.set(0, 0.22, 0.65);
    if (!isReflection) {
      counter.castShadow = true;
      counter.receiveShadow = true;
    }
    g.add(counter);

    const counterTop = new THREE.Mesh(new THREE.BoxGeometry(3.95, 0.1, 0.75), matte("#8A4E2E"));
    counterTop.position.set(0, 0.68, 0.65);
    g.add(counterTop);

    // Broth pot & bowl
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.42, 20), matte("#A4ADB8", 0.35));
    pot.position.set(-1.15, 0.92, 0.65);
    g.add(pot);

    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.1, 0.12, 16), matte("#F6E7C8"));
    bowl.position.set(0.1, 0.78, 0.75);
    g.add(bowl);

    // Shopkeeper doll behind counter
    const keeper = new THREE.Group();
    keeper.position.set(-0.2, 0.9, 0.0);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.38, 8, 14), matte("#6F8AA8"));
    keeper.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), matte("#F3C8A0"));
    head.position.y = 0.52;
    keeper.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.29, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), matte("#EDEDED"));
    hair.position.set(0, 0.56, -0.02);
    keeper.add(hair);
    g.add(keeper);

    // Sleeping orange cat on wooden stool
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.48, 16), matte("#7C492B"));
    stool.position.set(1.35, 0.04, 0.95);
    g.add(stool);
    const cat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), matte("#D9894A"));
    cat.scale.set(1.25, 0.75, 1.0);
    cat.position.set(1.35, 0.38, 0.95);
    g.add(cat);

    return { g, keeper, cat };
  }

  const mainShop = buildShop(false);
  scene.add(mainShop.g);

  // Neon OPEN sign (with flickering N)
  let nOn = true;
  const neonTexOn = makeNeonTexture(true);
  const neonTexOff = makeNeonTexture(false);
  const neonMat = new THREE.MeshBasicMaterial({ map: neonTexOn });
  const neonMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 0.4), neonMat);
  neonMesh.position.set(1.35, 1.55, -1.08);
  mainShop.g.add(neonMesh);

  // Upside-down wet road reflection
  const reflShop = buildShop(true);
  reflShop.g.scale.y = -1;
  reflShop.g.position.y = -0.42;
  scene.add(reflShop.g);

  // Semi-transparent wet asphalt surface
  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(24, 12),
    new THREE.MeshStandardMaterial({
      color: "#141628",
      roughness: 0.25,
      transparent: true,
      opacity: 0.76,
    })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.y = -0.21;
  road.receiveShadow = true;
  scene.add(road);

  // Passerby with red umbrella
  const walker = new THREE.Group();
  const coat = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.55, 8, 12), matte("#222538"));
  coat.position.y = 0.55;
  walker.add(coat);
  const umbrella = new THREE.Mesh(
    new THREE.ConeGeometry(0.68, 0.28, 16),
    matte("#D83B3B", 0.5)
  );
  umbrella.position.y = 1.25;
  walker.add(umbrella);
  walker.position.set(4.5, -0.18, 2.0);
  scene.add(walker);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Passerby walks right -> left across storefront (0.4s - 2.6s)
      const walkP = clamp((t - 0.4) / 2.3);
      walker.position.x = 4.8 - walkP * 9.8;
      walker.position.y = -0.18 + Math.abs(Math.sin(t * 9)) * 0.04;

      // Smooth dolly-in toward counter (2.1s - 5.8s)
      const dolly = easeInOut(clamp((t - 2.1) / 3.4));
      camera.position.set(0, 0.85 + dolly * 0.25, 9.2 - dolly * 4.4);
      camera.lookAt(0, 0.75 + dolly * 0.2, 0);

      // Flickering "N" in OPEN neon sign
      const flickerOn = !(t > 3.8 && t < 4.5 && Math.sin(t * 38) > 0) && t < 4.7;
      if (flickerOn !== nOn) {
        nOn = flickerOn;
        neonMat.map = nOn ? neonTexOn : neonTexOff;
        neonMat.needsUpdate = true;
      }

      // Subtle breathing on sleeping cat & shopkeeper idle
      const catScale = 1 + Math.sin(t * 2.5) * 0.03;
      mainShop.cat.scale.set(1.25 * catScale, 0.75 * catScale, catScale);
      mainShop.keeper.rotation.z = Math.sin(t * 1.4) * 0.03;

      // Warm lamp subtle flicker
      shopLight.intensity = 13.5 + Math.sin(t * 8.5) * 0.45;

      renderer.render(scene, camera);

      // Canvas 2D slanted rain + wet road ripples + pot steam
      if (rctx && rainCanvas) {
        rctx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);

        // Slanted rain streaks
        rctx.strokeStyle = "rgba(210, 224, 255, 0.34)";
        rctx.lineWidth = 1.25;
        rctx.beginPath();
        for (let i = 0; i < 140; i++) {
          const rx = ((hash(i * 3.1) * 960 - t * 140) % 960 + 960) % 960;
          const ry = ((hash(i * 7.7) * 540 + t * 520) % 540 + 540) % 540;
          rctx.moveTo(rx, ry);
          rctx.lineTo(rx - 7, ry + 20);
        }
        rctx.stroke();

        // Puddle splash rings on wet street
        rctx.strokeStyle = "rgba(255, 217, 160, 0.25)";
        rctx.lineWidth = 1.2;
        for (let i = 0; i < 12; i++) {
          const life = (t * 1.6 + hash(i * 11)) % 1;
          const px = 120 + hash(i * 5.3) * 720;
          const py = 400 + hash(i * 9.7) * 120;
          rctx.globalAlpha = 1 - life;
          rctx.beginPath();
          rctx.ellipse(px, py, 4 + life * 18, 1.5 + life * 6, 0, 0, Math.PI * 2);
          rctx.stroke();
        }
        rctx.globalAlpha = 1;
      }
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
      neonTexOn.dispose();
      neonTexOff.dispose();
      renderer.dispose();
      if (rctx && rainCanvas) rctx.clearRect(0, 0, rainCanvas.width, rainCanvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
