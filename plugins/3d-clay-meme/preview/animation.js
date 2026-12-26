import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function makeClayBump() {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 400; i++) {
    const x = hash(i * 2.1) * 128;
    const y = hash(i * 5.7) * 128;
    const r = 2 + hash(i * 8.3) * 6;
    ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.65, hash(i) * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function drawFace(ctx, state) {
  ctx.clearRect(0, 0, 160, 160);
  // Pink cheeks
  ctx.fillStyle = state === "wilted" ? "#d4947a" : "#f59aa8";
  ctx.beginPath();
  ctx.ellipse(42, 92, 12, 7, 0, 0, Math.PI * 2);
  ctx.ellipse(118, 92, 12, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#18141c";
  ctx.strokeStyle = "#18141c";
  ctx.lineWidth = 4.5;
  ctx.lineCap = "round";

  if (state === "happy") {
    // Big shiny eyes
    for (const ex of [56, 104]) {
      ctx.beginPath();
      ctx.arc(ex, 72, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ex - 3, 68, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#18141c";
    }
    ctx.beginPath();
    ctx.arc(80, 88, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (state === "wilted") {
    // Droopy dizzy eyes + wavy mouth + sweat drop
    for (const ex of [56, 104]) {
      ctx.beginPath();
      ctx.moveTo(ex - 9, 72);
      ctx.lineTo(ex + 9, 76);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(66, 98);
    ctx.quadraticCurveTo(80, 88, 94, 98);
    ctx.stroke();
    ctx.fillStyle = "#5fc3f5";
    ctx.beginPath();
    ctx.arc(124, 54, 6, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Smug flexing grin
    for (const ex of [56, 104]) {
      ctx.beginPath();
      ctx.arc(ex, 72, 9, Math.PI, 0);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(80, 86, 15, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.fillStyle = "#e2583e";
    ctx.fill();
    ctx.stroke();
  }
}

function drawCalendar(ctx, dayStr, urgent) {
  ctx.fillStyle = "#E5533D";
  ctx.fillRect(0, 0, 140, 170);
  ctx.fillStyle = "#FFF7E6";
  ctx.fillRect(8, 34, 124, 126);
  ctx.fillStyle = "#FFF7E6";
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("DAY", 70, 24);
  ctx.fillStyle = "#18141c";
  ctx.font = "900 62px system-ui, sans-serif";
  ctx.fillText(dayStr, 70, 118);
  if (urgent) {
    ctx.strokeStyle = "#E5533D";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(70, 96, 48, 40, -0.1, 0, Math.PI * 2);
    ctx.stroke();
  }
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const meme1 = root.querySelector("[data-meme-1]");
  const meme2 = root.querySelector("[data-meme-2]");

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
  scene.background = new THREE.Color("#F3DDB8");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 100);
  camera.position.set(0, 0.4, 8.6);

  const key = new THREE.DirectionalLight("#FFF4E0", 2.0);
  key.position.set(-3.5, 6.5, 6.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  scene.add(key);
  scene.add(new THREE.HemisphereLight("#FFF9EC", "#C7B4E0", 1.35));

  const clayBump = makeClayBump();
  const clay = (color) =>
    new THREE.MeshStandardMaterial({
      color,
      roughness: 0.9,
      metalness: 0.02,
      bumpMap: clayBump,
      bumpScale: 0.018,
    });

  // Room back wall & window opening
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(14, 8), clay("#F3DDB8"));
  wall.position.set(0, 0.3, -2.6);
  wall.receiveShadow = true;
  scene.add(wall);

  // Window sky & hills
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 2.8), clay("#BFE3F2"));
  sky.position.set(2.1, 0.85, -2.55);
  scene.add(sky);

  const hill = new THREE.Mesh(new THREE.SphereGeometry(1.5, 24, 16), clay("#9ED97A"));
  hill.scale.set(1.5, 0.55, 0.2);
  hill.position.set(2.1, -0.35, -2.45);
  scene.add(hill);

  // Lavender window frame
  const frameMat = clay("#C7B4E0");
  for (const [w, h, x, y] of [
    [4.1, 0.22, 2.1, 2.25],
    [4.1, 0.22, 2.1, -0.55],
    [0.22, 3.0, 0.15, 0.85],
    [0.22, 3.0, 4.05, 0.85],
  ]) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.18), frameMat);
    bar.position.set(x, y, -2.42);
    bar.castShadow = true;
    scene.add(bar);
  }

  // Smiling sun outside window
  const sunGroup = new THREE.Group();
  sunGroup.position.set(2.8, 1.35, -2.35);
  const sunBody = new THREE.Mesh(new THREE.SphereGeometry(0.45, 24, 18), clay("#F7B23B"));
  sunBody.scale.z = 0.5;
  sunGroup.add(sunBody);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI * 2) / 8;
    const ray = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 12), clay("#F7B23B"));
    ray.position.set(Math.cos(a) * 0.58, Math.sin(a) * 0.58, 0);
    ray.rotation.z = a - Math.PI / 2;
    sunGroup.add(ray);
  }
  scene.add(sunGroup);

  // Windowsill & striped railing
  const sill = new THREE.Mesh(new THREE.BoxGeometry(10, 0.35, 2.4), clay("#F2D29A"));
  sill.position.set(0, -1.55, -0.4);
  sill.receiveShadow = true;
  scene.add(sill);

  const rail = new THREE.Mesh(new THREE.BoxGeometry(12, 0.45, 0.3), clay("#B9A6DA"));
  rail.position.set(0, -2.1, 1.6);
  scene.add(rail);

  // Tear-off calendar on left wall
  const calCanvas = document.createElement("canvas");
  calCanvas.width = 140;
  calCanvas.height = 170;
  const calCtx = calCanvas.getContext("2d");
  drawCalendar(calCtx, "1", false);
  const calTex = new THREE.CanvasTexture(calCanvas);
  calTex.colorSpace = THREE.SRGBColorSpace;
  const calMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1.15, 1.4, 0.12),
    new THREE.MeshStandardMaterial({ map: calTex, roughness: 0.85 })
  );
  calMesh.position.set(-2.55, 0.75, -2.38);
  calMesh.castShadow = true;
  scene.add(calMesh);

  // Terracotta pot + cream heart
  const potGroup = new THREE.Group();
  potGroup.position.set(-0.25, -0.85, 0);
  const potBody = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.54, 1.05, 24), clay("#E2583E"));
  potBody.castShadow = true;
  potBody.receiveShadow = true;
  potGroup.add(potBody);
  const potRim = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.11, 12, 24), clay("#E2583E"));
  potRim.rotation.x = Math.PI / 2;
  potRim.position.y = 0.52;
  potRim.castShadow = true;
  potGroup.add(potRim);
  const saucer = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.72, 0.14, 24), clay("#FFF7E6"));
  saucer.position.y = -0.56;
  saucer.receiveShadow = true;
  potGroup.add(saucer);
  scene.add(potGroup);

  // Clay Plant Character
  const plantGroup = new THREE.Group();
  plantGroup.position.set(-0.25, -0.35, 0);
  const plantMat = clay("#5FD06B");

  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.75, 16), plantMat);
  stem.position.y = 0.35;
  stem.castShadow = true;
  plantGroup.add(stem);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 28, 22), plantMat);
  head.position.y = 1.02;
  head.castShadow = true;
  plantGroup.add(head);

  // Face decal
  const faceCanvas = document.createElement("canvas");
  faceCanvas.width = 160;
  faceCanvas.height = 160;
  const faceCtx = faceCanvas.getContext("2d");
  drawFace(faceCtx, "happy");
  const faceTex = new THREE.CanvasTexture(faceCanvas);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  const facePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.78, 0.78),
    new THREE.MeshBasicMaterial({ map: faceTex, transparent: true })
  );
  facePlane.position.set(0, 1.02, 0.56);
  plantGroup.add(facePlane);

  // Left & Right articulated leaves
  const leafGeo = new THREE.SphereGeometry(0.32, 18, 14);
  leafGeo.scale(1.3, 0.45, 0.45);
  const leafL = new THREE.Mesh(leafGeo, plantMat);
  leafL.position.set(-0.56, 0.65, 0);
  leafL.castShadow = true;
  const leafR = new THREE.Mesh(leafGeo, plantMat);
  leafR.position.set(0.56, 0.65, 0);
  leafR.castShadow = true;
  plantGroup.add(leafL, leafR);
  scene.add(plantGroup);

  // Pink watering can (enters at 3.8s)
  const canGroup = new THREE.Group();
  const canBody = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.38, 0.65, 20), clay("#F582A7"));
  canBody.castShadow = true;
  const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.65, 12), clay("#F582A7"));
  spout.position.set(-0.42, 0.12, 0);
  spout.rotation.z = 0.7;
  canGroup.add(canBody, spout);
  canGroup.position.set(3.4, 1.3, 0.3);
  scene.add(canGroup);

  // Flying clay stars (part 2)
  const stars = [];
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), clay("#F7B23B"));
    scene.add(s);
    stars.push(s);
  }

  let lastFace = "happy";
  let lastDay = "1";
  const cHealthy = new THREE.Color("#5FD06B");
  const cWilted = new THREE.Color("#C9B65A");

  return {
    renderFrame({ timeTicks }) {
      const rawT = timeTicks / ticksPerSecond;
      // 12fps stop-motion quantization for claymation feel
      const t = Math.floor(rawT * 12) / 12;

      // Calendar dates
      const dayStr = t < 1.2 ? "1" : t < 2.4 ? "3" : t < 3.6 ? "6" : "9!!";
      if (dayStr !== lastDay) {
        drawCalendar(calCtx, dayStr, dayStr === "9!!");
        calTex.needsUpdate = true;
        lastDay = dayStr;
      }

      // Plant state: happy (0-1.2) -> wilting (1.2-4.2) -> rescued/flexing (4.2-6.0)
      const isRescued = t >= 4.25;
      const wiltAmt = isRescued ? 0 : easeInOut(clamp((t - 1.1) / 2.2));
      plantMat.color.copy(cHealthy).lerp(cWilted, wiltAmt);

      const faceState = isRescued ? "flex" : wiltAmt > 0.35 ? "wilted" : "happy";
      if (faceState !== lastFace) {
        drawFace(faceCtx, faceState);
        faceTex.needsUpdate = true;
        lastFace = faceState;
      }

      // Squash & stretch + leaf choreography
      const sy = isRescued
        ? 1 + Math.abs(Math.sin(t * 7.5)) * 0.08
        : 1 - wiltAmt * 0.14 + Math.sin(t * 5) * 0.04;
      const sx = 1 / Math.sqrt(sy);
      plantGroup.scale.set(sx, sy, sx);
      plantGroup.rotation.z = isRescued ? Math.sin(t * 6) * 0.05 : -wiltAmt * 0.24;

      if (isRescued) {
        leafL.rotation.z = -0.65 - Math.abs(Math.sin(t * 8)) * 0.35;
        leafR.rotation.z = 0.65 + Math.abs(Math.sin(t * 8)) * 0.35;
      } else {
        leafL.rotation.z = 0.35 + wiltAmt * 0.75;
        leafR.rotation.z = -0.35 - wiltAmt * 0.75;
      }

      // Watering can pokes in around 3.7s - 4.4s
      const canP = clamp((t - 3.6) / 0.5) * (1 - clamp((t - 4.35) / 0.45));
      canGroup.position.set(3.4 - canP * 1.9, 1.35 - canP * 0.25, 0.3);
      canGroup.rotation.z = canP * 0.45;

      // Stars pop in part 2
      for (let i = 0; i < stars.length; i++) {
        const sp = clamp((t - 4.35) / 0.35);
        const a = (i * Math.PI * 2) / stars.length + t * 1.6;
        stars[i].scale.setScalar(sp);
        stars[i].position.set(
          -0.25 + Math.cos(a) * (1.25 + Math.sin(t * 4 + i) * 0.15),
          0.85 + Math.sin(a) * 0.85,
          0.35
        );
        stars[i].rotation.y = t * 3 + i;
      }

      // Sun gentle rotation
      sunGroup.rotation.z = Math.sin(t * 1.2) * 0.15;

      // Meme text switch
      if (meme1 && meme2) {
        meme1.style.opacity = isRescued ? "0" : "1";
        meme2.style.opacity = isRescued ? "1" : "0";
      }

      // Close-up climax cut at 2.7s - 3.6s
      const isCloseUp = rawT >= 2.7 && rawT < 3.6;
      if (isCloseUp) {
        camera.position.set(-0.25, 0.65, 4.9);
        camera.lookAt(-0.25, 0.45, 0);
      } else {
        camera.position.set(0, 0.4, 8.6);
        camera.lookAt(0, 0.2, 0);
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
        m.bumpMap?.dispose?.();
        m.dispose?.();
      }
      clayBump.dispose();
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
