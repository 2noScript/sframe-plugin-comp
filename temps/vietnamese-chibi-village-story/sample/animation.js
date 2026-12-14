import * as THREE from "three";
import { makeCard, paperTextures } from "paperkit-3d";

const INK = "#3b2a26";
const CREAM = "#fdf2df";
const SKIN = "#ece7f0";

const SHOT_SECONDS = 6;
const SHOTS = [
  { place: "market", light: "day", first: "Sáng nay chợ làng mở sớm.", second: "An ơi, cầm chiếc đèn này nhé!" },
  { place: "market", light: "cloud", first: "Mây kéo đến nhanh quá!", second: "Con sẽ qua sông trước khi tối." },
  { place: "river", light: "sunset", first: "Con thuyền rời bến.", second: "Giữ chiếc đèn cho chắc nhé!" },
  { place: "river", light: "storm", first: "Bỗng gió nổi lên.", second: "Ôi, chiếc đèn của con!" },
  { place: "house", light: "storm", first: "Ngoài kia mưa lớn rồi.", second: "Ta phải tìm An thôi!" },
  { place: "river", light: "night", first: "Giữa dòng sông tối...", second: "Một ánh sáng vẫn còn ở đó." },
  { place: "river", light: "night", first: "An gọi thật to.", second: "Ở đây! Con ở đây!" },
  { place: "river", light: "night", first: "Mọi người chèo đến.", second: "Nắm lấy tay ta!" },
  { place: "river", light: "dawn", first: "Bình minh hé sáng.", second: "Chiếc đèn dẫn cả làng về bến." },
  { place: "market", light: "day", first: "Chợ làng lại rộn ràng.", second: "Một ngọn đèn, bao tấm lòng." },
];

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
  const camera = new THREE.PerspectiveCamera(44, canvas.width / canvas.height, 0.1, 60);

  const key = new THREE.DirectionalLight("#fff1cf", 2.2);
  key.position.set(-4, 7, 4.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  const hemi = new THREE.HemisphereLight("#dff0ff", "#6e4c2e", 1.45);
  scene.add(key, hemi);

  const paper = paperTextures(renderer, { color: "#f3e6cc", size: 128, seed: 150 });
  const groundTex = makeWoodTexture("#d9b181", "#b88a58");
  const floorTex = makeWoodTexture("#73411f", "#4d270e");
  const anHappy = makeChibiTexture({ expr: "happy", hair: "boy", shirt: "#4d8294" });
  const anShock = makeChibiTexture({ expr: "shock", hair: "boy", shirt: "#4d8294" });
  const baSpeak = makeChibiTexture({ expr: "happy", hair: "bun", glasses: true, shirt: "#8d5b4c", headband: "#613d32" });

  const textures = [paper.map, paper.normalMap, groundTex, floorTex, anHappy, anShock, baSpeak];
  const geometries = [];
  const materials = [];
  const tGeo = (g) => { geometries.push(g); return g; };
  const tMat = (m) => { materials.push(m); return m; };

  const standee = (tex, w = 1.18, h = 1.48) => {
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

  // 1. Market Set
  const marketGroup = new THREE.Group();
  scene.add(marketGroup);
  const mFloor = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(18, 18)), tMat(new THREE.MeshLambertMaterial({ map: groundTex })));
  mFloor.rotation.x = -Math.PI / 2;
  mFloor.receiveShadow = true;
  marketGroup.add(mFloor);

  const hill = makeCard([[-6, 0], [6, 0], [4, 2.0], [0, 1.3], [-4, 2.2]], {
    paper, thickness: 0.06, seed: 11, paint: (p) => p.fill("#8dc36b"),
  });
  hill.position.set(0, 0, -5.5);
  marketGroup.add(hill);

  for (const [sx, sz] of [[-1.6, -2.5], [1.6, -2.8]]) {
    const wall = box(1.7, 1.4, 1.2, "#f1dfba");
    wall.position.set(sx, 0.7, sz);
    marketGroup.add(wall);
    const roof = box(2.05, 0.4, 1.5, "#a94f34");
    roof.position.set(sx, 1.55, sz);
    marketGroup.add(roof);
  }
  const mAn = standee(anHappy);
  mAn.position.set(-0.65, 0.02, 0.15);
  marketGroup.add(mAn);
  const mBa = standee(baSpeak);
  mBa.position.set(0.7, 0.02, -0.35);
  marketGroup.add(mBa);

  // 2. River Set
  const riverGroup = new THREE.Group();
  scene.add(riverGroup);
  const waterMat = tMat(new THREE.MeshLambertMaterial({ color: "#283f64" }));
  const water = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(20, 20)), waterMat);
  water.rotation.x = -Math.PI / 2;
  water.receiveShadow = true;
  riverGroup.add(water);

  const boatGroup = new THREE.Group();
  boatGroup.position.set(0, 0.12, -0.4);
  riverGroup.add(boatGroup);
  boatGroup.add(box(2.5, 0.34, 0.9, "#6b3e1f"));
  const rAn = standee(anHappy);
  rAn.position.set(-0.35, 0.16, 0);
  boatGroup.add(rAn);
  const rLantern = box(0.3, 0.38, 0.3, "#ffe4a6");
  rLantern.position.set(0.6, 0.52, 0);
  boatGroup.add(rLantern);
  const boatLight = new THREE.PointLight("#ffd678", 3.5, 8);
  boatLight.position.set(0.6, 0.8, 0.3);
  boatGroup.add(boatLight);

  const drops = Array.from({ length: 32 }, (_, i) => {
    const drop = new THREE.Mesh(
      tGeo(new THREE.PlaneGeometry(0.03, 0.45)),
      tMat(new THREE.MeshBasicMaterial({ color: "#b6d2f2", transparent: true, opacity: 0.48, side: THREE.DoubleSide }))
    );
    drop.rotation.z = -0.22;
    riverGroup.add(drop);
    return { mesh: drop, x: (hash(i + 1) - 0.5) * 6, y0: hash(i + 41) * 5, z: (hash(i + 91) - 0.5) * 3, spd: 5 + hash(i + 131) * 3 };
  });

  // 3. House Interior Set
  const houseGroup = new THREE.Group();
  scene.add(houseGroup);
  const hFloor = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(16, 14)), tMat(new THREE.MeshLambertMaterial({ map: floorTex })));
  hFloor.rotation.x = -Math.PI / 2;
  hFloor.receiveShadow = true;
  houseGroup.add(hFloor);
  const hWall = new THREE.Mesh(tGeo(new THREE.PlaneGeometry(14, 6)), tMat(new THREE.MeshLambertMaterial({ color: "#d9c27a" })));
  hWall.position.set(0, 3, -4);
  houseGroup.add(hWall);
  const hBa = standee(baSpeak, 1.25, 1.56);
  hBa.position.set(0, 0.02, -0.5);
  houseGroup.add(hBa);

  const SKY = {
    day: "#9ecff0",
    cloud: "#869db4",
    sunset: "#735c9b",
    storm: "#182b4a",
    night: "#0a153b",
    dawn: "#787fba",
  };

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const idx = Math.min(SHOTS.length - 1, Math.floor(s / SHOT_SECONDS));
      const shot = SHOTS[idx];
      const local = s - idx * SHOT_SECONDS;
      const subCut = local >= 3.0 ? 1 : 0;

      scene.background = new THREE.Color(SKY[shot.light]);
      const isDark = shot.light === "night" || shot.light === "storm";
      key.intensity = isDark ? 0.65 : 2.2;
      hemi.intensity = isDark ? 0.65 : 1.45;

      marketGroup.visible = shot.place === "market";
      riverGroup.visible = shot.place === "river";
      houseGroup.visible = shot.place === "house";

      const p = easeInOut(clamp01((local % 3.0) / 3.0));
      if (shot.place === "market") {
        mAn.position.y = 0.02 + Math.abs(Math.sin(s * 5)) * 0.07;
        mBa.position.y = 0.02 + Math.abs(Math.sin(s * 4.5 + 1)) * 0.06;
        camera.position.set(subCut ? 0.35 : -0.3, lerp(2.2, 1.75, p), lerp(4.4, 3.3, p));
        camera.lookAt(subCut ? 0.35 : -0.2, 1.05, -0.3);
      } else if (shot.place === "river") {
        waterMat.color.set(isDark ? "#283f64" : "#4b7f9e");
        rAn.material.map = shot.light === "storm" ? anShock : anHappy;
        boatGroup.rotation.z = Math.sin(s * 2.6) * 0.07;
        boatGroup.position.y = 0.12 + Math.sin(s * 3.2) * 0.05;
        for (const d of drops) {
          d.mesh.visible = shot.light === "storm";
          d.mesh.position.set(d.x, 4.5 - ((d.y0 + s * d.spd) % 5.0), d.z);
        }
        camera.position.set(subCut ? -0.35 : 0.25, lerp(2.0, 1.6, p), lerp(4.3, 3.2, p));
        camera.lookAt(0, 0.9, -0.4);
        camera.rotation.z += shot.light === "storm" ? -0.045 : 0.02 * Math.sin(s);
      } else {
        hBa.position.y = 0.02 + Math.sin(s * 3) * 0.04;
        camera.position.set(lerp(-0.2, 0.2, p), 1.75, lerp(3.4, 2.7, p));
        camera.lookAt(0, 1.0, -0.5);
      }

      renderer.render(scene, camera);
      if (captionEl) captionEl.textContent = subCut ? shot.second : shot.first;
    },
    dispose() {
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const t of textures) t.dispose();
      renderer.dispose();
    },
  };
}
