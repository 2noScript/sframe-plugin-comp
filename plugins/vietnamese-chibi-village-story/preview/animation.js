import * as THREE from "three";
import { makeCard, paperTextures } from "paperkit-3d";

const INK = "#3b2a26";
const CREAM = "#fdf2df";
const SKIN = "#ece7f0";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeInOut = (t) => t * t * (3 - 2 * t);
const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const lerp = (a, b, t) => a + (b - a) * t;
const hash = (v) => {
  const n = Math.sin(v * 127.1 + 74.7) * 43758.5453;
  return n - Math.floor(n);
};

function drawPopIcon(ctx, icon) {
  if (!icon) return;
  ctx.save();
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (icon === "!?") {
    ctx.translate(136, -152);
    ctx.rotate(0.14);
    ctx.font = "900 64px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 14;
    ctx.strokeStyle = CREAM;
    ctx.strokeText("!?", 0, 0);
    ctx.lineWidth = 7;
    ctx.strokeStyle = INK;
    ctx.strokeText("!?", 0, 0);
    ctx.fillStyle = "#e24d3b";
    ctx.fillText("!?", 0, 0);
  } else if (icon === "sweat") {
    ctx.translate(128, -112);
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.bezierCurveTo(18, -2, 20, 20, 0, 26);
    ctx.bezierCurveTo(-20, 20, -18, -2, 0, -24);
    ctx.closePath();
    ctx.lineWidth = 11;
    ctx.strokeStyle = CREAM;
    ctx.stroke();
    ctx.fillStyle = "#7cc7f7";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-5, 4, 3.5, 7, -0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (icon === "stress") {
    ctx.translate(-134, -148);
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 13;
    for (const [x1, y1, x2, y2] of [[-14, -16, -2, -4], [-22, 4, -6, 6], [4, -22, 6, -6]]) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.strokeStyle = "#d94338";
    ctx.lineWidth = 6;
    for (const [x1, y1, x2, y2] of [[-14, -16, -2, -4], [-22, 4, -6, 6], [4, -22, 6, -6]]) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
  } else if (icon === "sparkle") {
    for (const [sx, sy, sc] of [[132, -140, 1], [-134, -124, 0.72]]) {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(sc, sc);
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const r = i % 2 === 0 ? 20 : 6;
        const a = (i * Math.PI) / 4;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.lineWidth = 9;
      ctx.strokeStyle = CREAM;
      ctx.stroke();
      ctx.fillStyle = "#ffd95a";
      ctx.fill();
      ctx.lineWidth = 4;
      ctx.strokeStyle = INK;
      ctx.stroke();
      ctx.restore();
    }
  } else if (icon === "annoyed") {
    ctx.translate(128, -148);
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 12;
    for (const [cx, cy, s0, s1] of [[0, 0, 0.15, 0.45], [0, 0, 0.65, 0.95], [0, 0, 1.15, 1.45], [0, 0, 1.65, 1.95]]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 18, s0 * Math.PI, s1 * Math.PI);
      ctx.stroke();
    }
    ctx.strokeStyle = "#d94338";
    ctx.lineWidth = 5.5;
    for (const [cx, cy, s0, s1] of [[0, 0, 0.15, 0.45], [0, 0, 0.65, 0.95], [0, 0, 1.15, 1.45], [0, 0, 1.65, 1.95]]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 18, s0 * Math.PI, s1 * Math.PI);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function makeChibiTexture({
  expr = "happy",
  hair = "boy",
  glasses = false,
  shirt = "#4b7f8c",
  headband = null,
  mouthPhase = 0,
  icon = null,
  pose = "idle",
}) {
  const w = 512;
  const h = 640;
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
      if (fill) {
        ctx.fillStyle = fill;
        ctx.fill();
      }
      ctx.strokeStyle = INK;
      ctx.lineWidth = lw;
      ctx.stroke();
    }
  };

  const drawArm = (pass, pts) => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i += 1) {
      ctx.lineTo(pts[i][0], pts[i][1]);
    }
    if (pass === "rim") {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 54;
      ctx.stroke();
    } else if (pass === "border") {
      ctx.strokeStyle = CREAM;
      ctx.lineWidth = 44;
      ctx.stroke();
    } else {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 30;
      ctx.stroke();
      ctx.strokeStyle = shirt;
      ctx.lineWidth = 16;
      ctx.stroke();
    }
    const tip = pts[pts.length - 1];
    ctx.beginPath();
    ctx.arc(tip[0], tip[1], 14, 0, Math.PI * 2);
    strokeFill(pass, SKIN, 7);
  };

  const draw = (pass) => {
    ctx.save();
    ctx.translate(w / 2, h * 0.56);

    // Legs / feet with kicked-up pose on wave & handsUp
    if (pose === "wave" || pose === "handsUp") {
      ctx.beginPath();
      ctx.roundRect(-52, 178, 32, 36, 12);
      strokeFill(pass, "#473733", 7);
      ctx.save();
      ctx.translate(48, 174);
      ctx.rotate(-0.42);
      ctx.beginPath();
      ctx.roundRect(-16, -12, 32, 36, 12);
      strokeFill(pass, "#473733", 7);
      ctx.restore();
    } else {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.roundRect(dir * 34 - 16, 178, 32, 36, 12);
        strokeFill(pass, "#473733", 7);
      }
    }

    // Back/side arms behind or beside torso
    if (pose === "idle") {
      drawArm(pass, [[-68, 74], [-84, 134]]);
      drawArm(pass, [[68, 74], [84, 134]]);
    } else if (pose === "point") {
      drawArm(pass, [[-68, 74], [-82, 132]]);
      drawArm(pass, [[68, 74], [134, 52]]);
    } else if (pose === "handsUp") {
      drawArm(pass, [[-68, 72], [-126, 6]]);
      drawArm(pass, [[68, 72], [126, 6]]);
    } else if (pose === "hips") {
      drawArm(pass, [[-68, 74], [-108, 106], [-78, 134]]);
      drawArm(pass, [[68, 74], [108, 106], [78, 134]]);
    } else if (pose === "think") {
      drawArm(pass, [[-68, 74], [-82, 132]]);
    } else if (pose === "wave") {
      drawArm(pass, [[-68, 74], [-84, 132]]);
      drawArm(pass, [[68, 72], [128, 12]]);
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

    // Cheek blush
    const blushAlpha = expr === "blush" ? 0.65 : 0.34;
    ctx.fillStyle = `rgba(228, 112, 122, ${blushAlpha})`;
    ctx.beginPath();
    ctx.ellipse(-68, -24, expr === "blush" ? 22 : 18, expr === "blush" ? 12 : 9, 0, 0, Math.PI * 2);
    ctx.ellipse(68, -24, expr === "blush" ? 22 : 18, expr === "blush" ? 12 : 9, 0, 0, Math.PI * 2);
    ctx.fill();
    if (expr === "blush") {
      ctx.strokeStyle = "#d95b6c";
      ctx.lineWidth = 3.5;
      for (const cx of [-68, 68]) {
        for (const dx of [-8, 0, 8]) {
          ctx.beginPath();
          ctx.moveTo(cx + dx - 3, -18);
          ctx.lineTo(cx + dx + 3, -30);
          ctx.stroke();
        }
      }
    }

    ctx.strokeStyle = INK;
    ctx.fillStyle = INK;
    ctx.lineWidth = 7;

    if (expr === "shock") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 22, -88);
        ctx.quadraticCurveTo(dir * 44, -104, dir * 64, -84);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(dir * 42, -50, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42, -50, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.ellipse(0, 6, 17, 23, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (expr === "panic") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 20, -78);
        ctx.lineTo(dir * 62, -92);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.ellipse(dir * 42, -50, 21, 18, dir * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42 + dir * 4, -50, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#b84545";
      ctx.beginPath();
      ctx.moveTo(-22, 4);
      ctx.quadraticCurveTo(-10, -10, 0, 4);
      ctx.quadraticCurveTo(10, 18, 22, 4);
      ctx.quadraticCurveTo(12, 24, 0, 18);
      ctx.quadraticCurveTo(-12, 24, -22, 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (expr === "happy") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 24, -76);
        ctx.quadraticCurveTo(dir * 42, -88, dir * 60, -74);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(dir * 42, -44, 18, Math.PI * 1.15, Math.PI * 1.85);
        ctx.stroke();
      }
      ctx.fillStyle = "#944242";
      ctx.beginPath();
      ctx.arc(0, -4, 21, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (expr === "smug") {
      // One brow raised, one flat
      ctx.beginPath();
      ctx.moveTo(-62, -86);
      ctx.quadraticCurveTo(-42, -98, -22, -82);
      ctx.moveTo(22, -74);
      ctx.lineTo(62, -78);
      ctx.stroke();
      for (const dir of [-1, 1]) {
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.ellipse(dir * 42, -50, 17, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42 + 4, -50, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(-18, 2);
      ctx.quadraticCurveTo(4, 14, 24, -6);
      ctx.stroke();
    } else if (expr === "annoyed") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 18, -70);
        ctx.lineTo(dir * 60, -86);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(dir * 26, -54);
        ctx.lineTo(dir * 52, -46);
        ctx.lineTo(dir * 26, -38);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-18, 6);
      ctx.quadraticCurveTo(0, -8, 18, 6);
      ctx.stroke();
    } else if (expr === "scheming") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 16, -70);
        ctx.lineTo(dir * 62, -88);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.ellipse(dir * 42, -50, 18, 9, dir * -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42 + 5, -50, 5.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(-22, -2);
      ctx.quadraticCurveTo(0, 22, 22, -2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (expr === "blush") {
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 24, -74);
        ctx.quadraticCurveTo(dir * 44, -84, dir * 60, -68);
        ctx.stroke();
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(dir * 42, -48, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.beginPath();
        ctx.arc(dir * 42 - 4, -52, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.moveTo(-16, -2);
      ctx.quadraticCurveTo(-8, 10, 0, 0);
      ctx.quadraticCurveTo(8, 10, 16, -2);
      ctx.stroke();
    } else if (expr === "speaking") {
      const browLift = mouthPhase === 2 ? -8 : mouthPhase === 1 ? -4 : 0;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(dir * 24, -74 + browLift);
        ctx.quadraticCurveTo(dir * 42, -84 + browLift, dir * 60, -74 + browLift);
        ctx.stroke();
        if (mouthPhase === 2) {
          ctx.beginPath();
          ctx.arc(dir * 42, -46, 15, Math.PI * 1.15, Math.PI * 1.85);
          ctx.stroke();
        } else {
          ctx.fillStyle = INK;
          ctx.beginPath();
          ctx.arc(dir * 42, -50, 10.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fff";
          ctx.beginPath();
          ctx.arc(dir * 42 - 3, -53, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (mouthPhase === 0) {
        // closed
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.quadraticCurveTo(0, 6, 14, 0);
        ctx.stroke();
      } else if (mouthPhase === 1) {
        // half-open
        ctx.fillStyle = "#a84444";
        ctx.beginPath();
        ctx.ellipse(0, 2, 13, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (mouthPhase === 2) {
        // wide-open
        ctx.fillStyle = "#a84444";
        ctx.beginPath();
        ctx.arc(0, -4, 20, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // cheeky grin
        ctx.beginPath();
        ctx.moveTo(-18, 0);
        ctx.quadraticCurveTo(4, 15, 22, -4);
        ctx.stroke();
      }
    }

    if (glasses) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 7;
      for (const dir of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(dir * 42, -50, 31, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(-11, -50);
      ctx.lineTo(11, -50);
      ctx.stroke();
    }

    drawPopIcon(ctx, icon);
    if (pose === "think") {
      drawArm(pass, [[68, 74], [104, 86], [42, 42]]);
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

function makeCharacterBank(opts) {
  const speakPoses = ["idle", "point", "wave", "point"];
  const bank = {
    happy: makeChibiTexture({ ...opts, expr: "happy", icon: "sparkle", pose: "wave" }),
    shock: makeChibiTexture({ ...opts, expr: "shock", icon: "!?", pose: "handsUp" }),
    panic: makeChibiTexture({ ...opts, expr: "panic", icon: "sweat", pose: "handsUp" }),
    smug: makeChibiTexture({ ...opts, expr: "smug", icon: "sparkle", pose: "hips" }),
    annoyed: makeChibiTexture({ ...opts, expr: "annoyed", icon: "annoyed", pose: "hips" }),
    scheming: makeChibiTexture({ ...opts, expr: "scheming", pose: "think" }),
    blush: makeChibiTexture({ ...opts, expr: "blush", pose: "think" }),
    speaking: [0, 1, 2, 3].map((mouthPhase) =>
      makeChibiTexture({ ...opts, expr: "speaking", mouthPhase, pose: speakPoses[mouthPhase] })
    ),
  };
  return bank;
}

function listBankTextures(bank) {
  return [
    bank.happy,
    bank.shock,
    bank.panic,
    bank.smug,
    bank.annoyed,
    bank.scheming,
    bank.blush,
    ...bank.speaking,
  ];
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

function createScene(root, { ticksPerSecond }) {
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
  const anBank = makeCharacterBank({ hair: "boy", shirt: "#4d8294" });
  const baBank = makeCharacterBank({ hair: "bun", glasses: true, shirt: "#8d5b4c", headband: "#613d32" });

  const textures = [
    paper.map,
    paper.normalMap,
    groundTex,
    ...listBankTextures(anBank),
    ...listBankTextures(baBank),
  ];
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

  const mAn = standee(anBank.happy, 1.15, 1.45);
  mAn.position.set(-0.85, 0.02, 0.1);
  marketGroup.add(mAn);

  const mBa = standee(baBank.speaking[0], 1.2, 1.5);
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
  boatGroup.add(box(2.8, 0.36, 0.95, "#6b3e1f"));
  const rAn = standee(anBank.shock, 1.15, 1.45);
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

  const speakFrame = (s, hz = 8) => Math.floor(s * hz) % 4;
  const squashPop = (s, beats) => {
    let sy = 1;
    for (const bt of beats) {
      const dt = s - bt;
      if (dt >= 0 && dt < 0.32) {
        const env = Math.exp(-dt * 11) * Math.sin(dt * 26);
        sy += env * 0.16;
      }
    }
    return { sx: 1 / Math.sqrt(sy), sy };
  };
  const applyActing = (mesh, s, beats, mode = "idle") => {
    const { sx, sy } = squashPop(s, beats);
    mesh.scale.set(sx, sy, 1);
    if (mode === "speak") {
      mesh.rotation.x = -0.09 + Math.sin(s * 11) * 0.03;
    } else if (mode === "recoil") {
      mesh.rotation.x = 0.14 + Math.sin(s * 22) * 0.04;
    } else {
      mesh.rotation.x = 0;
    }
  };
  const AN_BEATS = [0, 1.5, 1.8, 2.4, 3.0, 3.75, 4.5, 5.55];
  const BA_BEATS = [0, 1.5, 2.6];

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

        const isSecondBeat = s >= 1.5;
        mAn.position.y = 0.02 + Math.abs(Math.sin(s * 5.2)) * 0.07;
        mBa.position.y = 0.02 + Math.abs(Math.sin(s * 6.5 + 0.8)) * 0.065;
        mAn.rotation.z = Math.sin(s * 4.2) * 0.035;
        mBa.rotation.z = Math.sin(s * 5.5 + 1.1) * 0.04;
        lantern.position.y = 0.72 + Math.sin(s * 4) * 0.06;

        if (!isSecondBeat) {
          // Beat 1: High-angle wide establishing + Ba speaking
          const p = easeInOut(clamp01(s / 1.5));
          mAn.material.map = anBank.happy;
          mBa.material.map = baBank.speaking[speakFrame(s, 7.5)];
          applyActing(mAn, s, AN_BEATS, "idle");
          applyActing(mBa, s, BA_BEATS, "speak");
          camera.fov = lerp(42, 39, p);
          camera.updateProjectionMatrix();
          camera.position.set(lerp(-0.45, 0.1, p), lerp(2.8, 2.25, p), lerp(5.1, 4.1, p));
          camera.lookAt(0, 1.0, -0.3);
          camera.rotation.z += 0.07; // +4 deg Dutch tilt
        } else {
          // Beat 2: Fast punch-in to face closeup on Ba & An reaction
          const p = easeOutBack(clamp01((s - 1.5) / 0.35));
          const beatLocal = s - 1.5;
          mBa.material.map = beatLocal > 1.1 ? baBank.smug : baBank.speaking[speakFrame(s, 8.5)];
          mAn.material.map = beatLocal < 0.3 ? anBank.happy : beatLocal < 0.9 ? anBank.blush : anBank.happy;
          applyActing(mBa, s, BA_BEATS, beatLocal > 1.1 ? "idle" : "speak");
          applyActing(mAn, s, AN_BEATS, beatLocal >= 0.3 && beatLocal < 0.9 ? "recoil" : "idle");
          camera.fov = lerp(39, 34, p);
          camera.updateProjectionMatrix();
          camera.position.set(lerp(0.1, 0.22, p), lerp(2.0, 1.28, p), lerp(4.0, 2.45, p));
          camera.lookAt(lerp(0, 0.18, p), 1.08, -0.15);
          camera.rotation.z += lerp(0.05, -0.11, p); // -6.3 deg Dutch tilt
        }

        if (captionEl) captionEl.textContent = s < 1.5 ? "Sáng nay chợ làng mở sớm." : "An ơi, cầm chiếc đèn này nhé!";
      } else {
        const local = s - 3.0;
        scene.background = new THREE.Color("#0a153b");
        key.intensity = 0.55;
        hemi.intensity = 0.65;

        boatGroup.rotation.z = Math.sin(local * 2.8) * 0.075;
        boatGroup.position.y = 0.12 + Math.sin(local * 3.4) * 0.05;
        for (const d of drops) {
          d.mesh.position.set(d.x, 4.5 - ((d.y0 + local * d.spd) % 5.0), d.z);
        }

        if (local < 1.5) {
          // Beat 3: Shock + Panic with Dutch tilt (-8.5 deg) and micro-shake
          const p = easeInOut(clamp01(local / 0.35));
          rAn.material.map = local < 0.75 ? anBank.shock : anBank.panic;
          rAn.rotation.z = Math.sin(local * 18) * 0.04;
          applyActing(rAn, s, AN_BEATS, "recoil");
          const shakeX = Math.sin(local * 47) * 0.032;
          const shakeY = Math.cos(local * 59) * 0.026;
          camera.fov = lerp(40, 35, p);
          camera.updateProjectionMatrix();
          camera.position.set(lerp(0.35, -0.22, p) + shakeX, lerp(1.9, 1.48, p) + shakeY, lerp(4.1, 2.55, p));
          camera.lookAt(-0.28, 1.05, -0.4);
          camera.rotation.z += -0.148; // -8.5 deg Dutch tilt
        } else {
          // Beat 4: Low-angle reaction tilt looking up at An speaking
          const p = easeInOut(clamp01((local - 1.5) / 0.45));
          rAn.material.map = local < 2.55 ? anBank.speaking[speakFrame(local, 7.5)] : anBank.happy;
          rAn.rotation.z = Math.sin(local * 5) * 0.025;
          applyActing(rAn, s, AN_BEATS, local < 2.55 ? "speak" : "idle");
          camera.fov = lerp(35, 34, p);
          camera.updateProjectionMatrix();
          camera.position.set(lerp(-0.22, 0.08, p), lerp(1.48, 0.88, p), lerp(2.55, 2.35, p));
          camera.lookAt(0.05, 1.25, -0.4);
          camera.rotation.z += lerp(-0.08, 0.09, p); // +5.1 deg tilt
        }

        if (captionEl) captionEl.textContent = s < 4.5 ? "Bỗng gió nổi lên!" : "Một ánh sáng vẫn còn ở đó.";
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

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
