import * as THREE from "three";
import { makeCard, paperTextures } from "paperkit-3d";

const INK = "#3b2a26";
const CREAM = "#fdf2df";
const SKIN = "#ece7f0";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOut = (t) => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (v) => {
  const n = Math.sin(v * 127.1 + 74.7) * 43758.5453;
  return n - Math.floor(n);
};

function makeChibiTexture({ expr = "happy", hair = "boy", glasses = false, shirt = "#4b7f8c", headband = null }) {
  const w = 512, h = 640;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");

  const strokeFill = (pass, fill, lw = 8) => {
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    if (pass === "rim") {
      ctx.fillStyle = INK;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 34;
      ctx.fill();
      ctx.stroke();
    } else if (pass === "border") {
      ctx.fillStyle = CREAM;
      ctx.strokeStyle = CREAM;
      ctx.lineWidth = 24;
      ctx.fill();
      ctx.stroke();
    } else {
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      ctx.strokeStyle = INK;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  };

  const draw = (pass) => {
    ctx.save();
    ctx.translate(w / 2, h * 0.56);
    for (const dir of [-1, 1]) {
      ctx.beginPath();
      ctx.roundRect(dir * 34 - 16, 178, 32, 36, 12);
      strokeFill(pass, "#473733", 7);
    }
    ctx.beginPath();
    ctx.moveTo(-64, 52);
    ctx.quadraticCurveTo(-84, 145, -88, 192);
    ctx.lineTo(88, 192);
    ctx.quadraticCurveTo(84, 145, 64, 52);
    ctx.closePath();
    strokeFill(pass, shirt, 8);

    if (hair === "flaps" || hair === "bun") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.roundRect(dir * 102 - 22, -112, 44, 152, 16);
        strokeFill(pass, INK, 7);
      }
    }
    if (hair === "bun") {
      ctx.beginPath();
      ctx.arc(0, -184, 42, 0, Math.PI * 2);
      strokeFill(pass, INK, 7);
    }

    ctx.beginPath();
    ctx.roundRect(-108, -158, 216, 206, 68);
    strokeFill(pass, SKIN, 9);

    ctx.beginPath();
    ctx.moveTo(-108, -76);
    ctx.bezierCurveTo(-112, -168, 112, -168, 108, -76);
    ctx.quadraticCurveTo(60, -112, 0, -106);
    ctx.quadraticCurveTo(-60, -112, -108, -76);
    ctx.closePath();
    strokeFill(pass, INK, 7);

    if (hair === "boy") {
      ctx.beginPath();
      ctx.moveTo(-4, -154);
      ctx.quadraticCurveTo(-18, -196, 22, -178);
      ctx.quadraticCurveTo(6, -162, 12, -154);
      ctx.closePath();
      strokeFill(pass, INK, 6);
    }
    if (headband) {
      ctx.beginPath();
      ctx.roundRect(-94, -138, 188, 30, 14);
      strokeFill(pass, headband, 7);
    }

    if (pass !== "art") {
      ctx.restore();
      return;
    }

    ctx.fillStyle = INK;
    for (const by of [104, 134]) {
      ctx.beginPath();
      ctx.arc(0, by, 5.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(228, 128, 132, 0.32)";
    ctx.beginPath();
    ctx.ellipse(-68, -26, 18, 9, 0, 0, Math.PI * 2);
    ctx.ellipse(68, -26, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 7;
    if (expr === "shock") {
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 23, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 2, 16, 21, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "happy") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -46, 18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.fillStyle = "#944242";
      ctx.beginPath();
      ctx.arc(0, -6, 20, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, -10, 17, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    }

    if (glasses) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -52, 31, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-11, -52);
      ctx.lineTo(11, -52);
      ctx.stroke();
    }
    ctx.restore();
  };

  draw("rim");
  draw("border");
  draw("art");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWoodTexture(base = "#8c572e", seam = "#5c3416") {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 6; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? base : seam;
    ctx.globalAlpha = i % 2 === 0 ? 1 : 0.18;
    ctx.fillRect(i * 42.6, 0, 40, 256);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

export function mount(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".village-story__stage");
  if (!canvas) throw new Error("Missing stage canvas");
  const captionEl = root.querySelector(".village-story__caption");

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, canvas.width / canvas.height, 0.1, 60);

  const key = new THREE.DirectionalLight("#fff1cf", 2.2);
  key.position.set(-4, 7, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  const hemi = new THREE.HemisphereLight("#dff0ff", "#6e4c2e", 1.45);
  scene.add(key, hemi);

  const paper = paperTextures(renderer, { color: "#f3e6cc", size: 128, seed: 150 });
  const groundTex = makeWoodTexture("#d9b181", "#b88a58");
  const anHappy = makeChibiTexture({ expr: "happy", hair: "boy", shirt: "#4d8294" });
  const anShock = makeChibiTexture({ expr: "shock", hair: "boy", shirt: "#4d8294" });
  const baSpeak = makeChibiTexture({ expr: "happy", hair: "bun", glasses: true, shirt: "#8d5b4c", headband: "#613d32" });

  const textures = [paper.map, paper.normalMap, groundTex, anHappy, anShock, baSpeak];
  const geometries = [];
  const materials = [];
  const tGeo = (g) => { geometries.push(g); return g; };
  const tMat = (m) => { materials.push(m); return m; };

  const standee = (tex, w = 1.2, h = 1.5) => {
    const g = tGeo(new THREE.PlaneGeometry(w, h));
    g.translate(0, h / 2, 0);
    const m = tMat(new THREE.MeshLambertMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide }));
    const mesh = new THREE.Mesh(g, m);
    mesh.castShadow = true;
    return mesh;
  };
  const box = (w, h, d, color) => {
    const mesh = new THREE.Mesh(tGeo(new THREE.BoxGeometry(w, h, d)), tMat(new THREE.MeshLambertMaterial({ color })));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  };

  // 1. Sunlit 3D Market Set (0 - 3s)
  const marketGroup = new THREE.Group();
  scene.add(marketGroup);

  const mFloor = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(20, 16)), tMat(new THREE.MeshLambertMaterial({ map: groundTex })));
  mFloor.rotation.x = -Math.PI / 2;
  mFloor.receiveShadow = true;
  marketGroup.add(mFloor);

  const hill = makeCard([[-8, 0], [8, 0], [5, 2.2], [0, 1.5], [-4.5, 2.5]], {
    paper, thickness: 0.06, seed: 11, paint: (p) => p.fill("#8dc36b"),
  });
  hill.position.set(0, 0, -5.8);
  marketGroup.add(hill);

  for (const [sx, sz] of [[-2.4, -2.5], [2.4, -2.8]]) {
    const wall = box(2.1, 1.5, 1.4, "#f1dfba");
    wall.position.set(sx, 0.75, sz);
    marketGroup.add(wall);
    const roof = box(2.45, 0.45, 1.75, "#a94f34");
    roof.position.set(sx, 1.65, sz);
    marketGroup.add(roof);
  }

  const sunBeam = new THREE.Mesh(
    tGeo(new THREE.PlaneGeometry(2.8, 9)),
    tMat(new THREE.MeshBasicMaterial({ color: "#fff0bd", transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }))
  );
  sunBeam.position.set(-1.5, 2.6, -2.2);
  sunBeam.rotation.z = -0.45;
  marketGroup.add(sunBeam);

  const mAn = standee(anHappy, 1.15, 1.45);
  mAn.position.set(-0.85, 0.02, 0.1);
  marketGroup.add(mAn);

  const mBa = standee(baSpeak, 1.2, 1.5);
  mBa.position.set(0.95, 0.02, -0.35);
  marketGroup.add(mBa);

  const lantern = box(0.28, 0.36, 0.28, "#ffcf66");
  lantern.position.set(0.15, 0.75, -0.05);
  marketGroup.add(lantern);

  // 2. Nighttime 3D River & Boat Set (3 - 6s)
  const riverGroup = new THREE.Group();
  scene.add(riverGroup);

  const water = new THREE.Mesh(
    tGeo(new THREE.PlaneGeometry(22, 18)),
    tMat(new THREE.MeshLambertMaterial({ color: "#283f64" }))
  );
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  riverGroup.add(water);

  const boatGroup = new THREE.Group();
  boatGroup.position.set(0, 0.12, -0.4);
  riverGroup.add(boatGroup);
  const hull = box(2.8, 0.36, 0.95, "#6b3e1f");
  boatGroup.add(hull);
  const rAn = standee(anShock, 1.15, 1.45);
  rAn.position.set(-0.35, 0.18, 0);
  boatGroup.add(rAn);
  const rLantern = box(0.32, 0.4, 0.32, "#ffe4a6");
  rLantern.position.set(0.65, 0.55, 0);
  boatGroup.add(rLantern);
  const boatLight = new THREE.PointLight("#ffd678", 3.5, 7);
  boatLight.position.set(0.65, 0.85, 0.3);
  boatGroup.add(boatLight);

  const rainGroup = new THREE.Group();
  riverGroup.add(rainGroup);
  const drops = Array.from({ length: 36 }, (_, i) => {
    const drop = new THREE.Mesh(
      tGeo(new THREE.PlaneGeometry(0.03, 0.45)),
      tMat(new THREE.MeshBasicMaterial({ color: "#b6d2f2", transparent: true, opacity: 0.48, side: THREE.DoubleSide }))
    );
    drop.rotation.z = -0.22;
    rainGroup.add(drop);
    return { mesh: drop, x: (hash(i + 1) - 0.5) * 9, y0: hash(i + 41) * 5, z: (hash(i + 91) - 0.5) * 4, spd: 5 + hash(i + 131) * 3 };
  });

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const inNight = s >= 3.0;

      marketGroup.visible = !inNight;
      riverGroup.visible = inNight;

      if (!inNight) {
        scene.background = new THREE.Color("#9ecff0");
        key.intensity = 2.2;
        hemi.intensity = 1.45;

        const p = easeInOut(clamp01(s / 3.0));
        mAn.position.y = 0.02 + Math.abs(Math.sin(s * 5)) * 0.07;
        mBa.position.y = 0.02 + Math.abs(Math.sin(s * 4.5 + 1)) * 0.06;
        lantern.position.y = 0.72 + Math.sin(s * 4) * 0.06;

        camera.position.set(lerp(-0.4, 0.25, p), lerp(2.1, 1.65, p), lerp(4.8, 3.6, p));
        camera.lookAt(0, 1.0, -0.4);
        camera.rotation.z += 0.02 * Math.sin(s * 1.1);

        if (captionEl) captionEl.textContent = s < 1.5 ? "Sáng nay chợ làng mở sớm." : "An ơi, cầm chiếc đèn này nhé!";
      } else {
        const local = s - 3.0;
        scene.background = new THREE.Color("#0a153b");
        key.intensity = 0.55;
        hemi.intensity = 0.65;

        boatGroup.rotation.z = Math.sin(local * 2.8) * 0.07;
        boatGroup.position.y = 0.12 + Math.sin(local * 3.4) * 0.05;
        for (const d of drops) {
          d.mesh.position.set(d.x, 4.5 - ((d.y0 + local * d.spd) % 5.0), d.z);
        }

        const p = easeInOut(clamp01(local / 3.0));
        camera.position.set(lerp(0.3, -0.2, p), lerp(1.9, 1.55, p), lerp(4.4, 3.4, p));
        camera.lookAt(0, 0.9, -0.4);
        camera.rotation.z += -0.045;

        if (captionEl) captionEl.textContent = s < 4.5 ? "Bỗng gió nổi lên." : "Một ánh sáng vẫn còn ở đó.";
      }

      renderer.render(scene, camera);
    },
    dispose() {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      renderer.dispose();
    },
  };
}
