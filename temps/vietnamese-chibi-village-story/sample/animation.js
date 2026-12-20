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
    for (const [s0, s1] of [[0.15, 0.45], [0.65, 0.95], [1.15, 1.45], [1.65, 1.95]]) {
      ctx.beginPath();
      ctx.arc(0, 0, 18, s0 * Math.PI, s1 * Math.PI);
      ctx.stroke();
    }
    ctx.strokeStyle = "#d94338";
    ctx.lineWidth = 5.5;
    for (const [s0, s1] of [[0.15, 0.45], [0.65, 0.95], [1.15, 1.45], [1.65, 1.95]]) {
      ctx.beginPath();
      ctx.arc(0, 0, 18, s0 * Math.PI, s1 * Math.PI);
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
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.quadraticCurveTo(0, 6, 14, 0);
        ctx.stroke();
      } else if (mouthPhase === 1) {
        ctx.fillStyle = "#a84444";
        ctx.beginPath();
        ctx.ellipse(0, 2, 13, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      } else if (mouthPhase === 2) {
        ctx.fillStyle = "#a84444";
        ctx.beginPath();
        ctx.arc(0, -4, 20, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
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
  return {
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
  const anBank = makeCharacterBank({ hair: "boy", shirt: "#4d8294" });
  const baBank = makeCharacterBank({ hair: "bun", glasses: true, shirt: "#8d5b4c", headband: "#613d32" });

  const textures = [
    paper.map,
    paper.normalMap,
    groundTex,
    floorTex,
    ...listBankTextures(anBank),
    ...listBankTextures(baBank),
  ];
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
  const mAn = standee(anBank.happy);
  mAn.position.set(-0.65, 0.02, 0.15);
  marketGroup.add(mAn);
  const mBa = standee(baBank.speaking[0]);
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
  const rAn = standee(anBank.happy);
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
  const hBa = standee(baBank.speaking[0], 1.25, 1.56);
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

  const speakFrame = (s, hz = 8) => Math.floor(s * hz) % 4;

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const idx = Math.min(SHOTS.length - 1, Math.floor(s / SHOT_SECONDS));
      const shot = SHOTS[idx];
      const local = s - idx * SHOT_SECONDS;
      const subCut = local >= 3.0 ? 1 : 0;
      const beatTime = local % 3.0;
      const p = easeInOut(clamp01(beatTime / 3.0));
      const punch = easeOutBack(clamp01(beatTime / 0.35));

      scene.background = new THREE.Color(SKY[shot.light]);
      const isDark = shot.light === "night" || shot.light === "storm";
      key.intensity = isDark ? 0.65 : 2.2;
      hemi.intensity = isDark ? 0.65 : 1.45;

      marketGroup.visible = shot.place === "market";
      riverGroup.visible = shot.place === "river";
      houseGroup.visible = shot.place === "house";

      if (shot.place === "market") {
        mAn.position.y = 0.02 + Math.abs(Math.sin(s * 5.2)) * 0.07;
        mBa.position.y = 0.02 + Math.abs(Math.sin(s * 6.0 + 1)) * 0.06;
        mAn.rotation.z = Math.sin(s * 4.1) * 0.035;
        mBa.rotation.z = Math.sin(s * 5.1 + 0.7) * 0.035;

        if (idx === 0) {
          if (!subCut) {
            mAn.material.map = anBank.happy;
            mBa.material.map = baBank.speaking[speakFrame(s, 7.5)];
            camera.fov = lerp(45, 42, p);
            camera.updateProjectionMatrix();
            camera.position.set(lerp(-0.4, 0.05, p), lerp(2.85, 2.35, p), lerp(4.9, 4.1, p));
            camera.lookAt(0, 1.0, -0.2);
            camera.rotation.z += 0.07;
          } else {
            mBa.material.map = beatTime > 2.2 ? baBank.smug : baBank.speaking[speakFrame(s, 8.5)];
            mAn.material.map = beatTime < 0.35 ? anBank.happy : beatTime < 1.5 ? anBank.blush : anBank.happy;
            camera.fov = lerp(42, 36, punch);
            camera.updateProjectionMatrix();
            camera.position.set(lerp(0.05, 0.25, punch), lerp(2.1, 1.32, punch), lerp(4.0, 2.55, punch));
            camera.lookAt(0.2, 1.08, -0.2);
            camera.rotation.z += lerp(0.05, -0.11, punch);
          }
        } else if (idx === 1) {
          if (!subCut) {
            mAn.material.map = beatTime < 0.9 ? anBank.shock : anBank.speaking[speakFrame(s, 8.5)];
            mBa.material.map = beatTime < 0.35 ? baBank.happy : baBank.annoyed;
            camera.fov = lerp(44, 38, punch);
            camera.updateProjectionMatrix();
            camera.position.set(lerp(-0.2, -0.45, punch), lerp(2.0, 1.45, punch), lerp(4.2, 2.8, punch));
            camera.lookAt(-0.4, 1.05, 0);
            camera.rotation.z += 0.12;
          } else {
            mAn.material.map = beatTime > 2.1 ? anBank.smug : anBank.speaking[speakFrame(s, 8)];
            mBa.material.map = baBank.annoyed;
            camera.fov = 37;
            camera.updateProjectionMatrix();
            camera.position.set(-0.3, 0.92, lerp(2.9, 2.5, p));
            camera.lookAt(-0.25, 1.25, 0);
            camera.rotation.z += -0.09;
          }
        } else {
          // idx === 9 finale
          if (!subCut) {
            mAn.material.map = anBank.happy;
            mBa.material.map = baBank.speaking[speakFrame(s, 7.5)];
            camera.fov = 44;
            camera.updateProjectionMatrix();
            camera.position.set(lerp(-0.35, 0.1, p), lerp(2.75, 2.15, p), lerp(4.8, 3.8, p));
            camera.lookAt(0, 1.0, -0.2);
            camera.rotation.z += 0.06;
          } else {
            mAn.material.map = anBank.happy;
            mBa.material.map = baBank.happy;
            camera.fov = lerp(44, 38, punch);
            camera.updateProjectionMatrix();
            camera.position.set(0, lerp(1.9, 1.4, punch), lerp(3.8, 2.75, punch));
            camera.lookAt(0, 1.05, -0.1);
            camera.rotation.z += 0.03 * Math.sin(s * 2);
          }
        }
      } else if (shot.place === "river") {
        waterMat.color.set(isDark ? "#283f64" : "#4b7f9e");
        boatGroup.rotation.z = Math.sin(s * 2.6) * 0.075;
        boatGroup.position.y = 0.12 + Math.sin(s * 3.2) * 0.05;
        rAn.rotation.z = Math.sin(s * 5.0) * 0.03;
        for (const d of drops) {
          d.mesh.visible = shot.light === "storm";
          d.mesh.position.set(d.x, 4.5 - ((d.y0 + s * d.spd) % 5.0), d.z);
        }

        if (shot.light === "storm") {
          const shakeX = Math.sin(s * 47) * 0.032;
          const shakeY = Math.cos(s * 59) * 0.026;
          rAn.material.map = !subCut
            ? (beatTime < 1.2 ? anBank.shock : anBank.panic)
            : (beatTime < 1.0 ? anBank.panic : anBank.speaking[speakFrame(s, 9.5)]);
          rAn.rotation.z = Math.sin(s * 18) * 0.04;
          camera.fov = lerp(42, 35, punch);
          camera.updateProjectionMatrix();
          camera.position.set((subCut ? -0.22 : 0.18) + shakeX, lerp(1.8, 1.38, punch) + shakeY, lerp(3.9, 2.45, punch));
          camera.lookAt(-0.28, 1.02, -0.4);
          camera.rotation.z += subCut ? -0.16 : -0.14;
        } else if (shot.light === "night") {
          if (idx === 5) {
            rAn.material.map = !subCut ? anBank.panic : (beatTime < 1.0 ? anBank.shock : anBank.happy);
            camera.fov = subCut ? 35 : 43;
            camera.updateProjectionMatrix();
            camera.position.set(subCut ? -0.1 : 0.25, subCut ? 1.35 : 2.55, subCut ? 2.45 : lerp(4.6, 3.8, p));
            camera.lookAt(subCut ? 0 : -0.1, 1.0, -0.4);
            camera.rotation.z += subCut ? 0.08 : -0.09;
          } else if (idx === 6) {
            rAn.material.map = !subCut ? anBank.speaking[speakFrame(s, 9.5)] : (beatTime < 2.2 ? anBank.speaking[speakFrame(s, 9.5)] : anBank.panic);
            camera.fov = subCut ? 34 : 38;
            camera.updateProjectionMatrix();
            camera.position.set(subCut ? -0.25 : 0.15, subCut ? 1.15 : 0.85, subCut ? 2.2 : 2.85);
            camera.lookAt(-0.28, subCut ? 1.08 : 1.25, -0.4);
            camera.rotation.z += subCut ? -0.11 : 0.13;
          } else {
            rAn.material.map = !subCut ? anBank.happy : (beatTime < 1.2 ? anBank.blush : anBank.happy);
            camera.fov = subCut ? 36 : 42;
            camera.updateProjectionMatrix();
            camera.position.set(lerp(0.25, -0.15, p), subCut ? 1.35 : 2.1, subCut ? 2.55 : lerp(4.2, 3.4, p));
            camera.lookAt(-0.1, 1.0, -0.4);
            camera.rotation.z += subCut ? 0.10 : -0.07;
          }
        } else {
          // sunset or dawn
          rAn.material.map = !subCut
            ? anBank.happy
            : (shot.light === "sunset" ? anBank.scheming : (beatTime < 1.4 ? anBank.smug : anBank.happy));
          camera.fov = subCut ? 36 : 43;
          camera.updateProjectionMatrix();
          camera.position.set(subCut ? -0.18 : 0.25, subCut ? 0.95 : lerp(2.6, 2.0, p), subCut ? 2.55 : lerp(4.6, 3.7, p));
          camera.lookAt(-0.15, subCut ? 1.2 : 0.95, -0.4);
          camera.rotation.z += subCut ? 0.08 : -0.07;
        }
      } else {
        // house interior
        hBa.position.y = 0.02 + Math.sin(s * 6.5) * 0.045;
        hBa.rotation.z = Math.sin(s * 5.2) * 0.035;
        if (!subCut) {
          hBa.material.map = beatTime < 1.0 ? baBank.annoyed : baBank.speaking[speakFrame(s, 8)];
          camera.fov = 40;
          camera.updateProjectionMatrix();
          camera.position.set(lerp(-0.25, 0.15, p), 1.75, lerp(3.4, 2.8, p));
          camera.lookAt(0, 1.0, -0.5);
          camera.rotation.z += 0.10;
        } else {
          hBa.material.map = beatTime < 0.9 ? baBank.panic : baBank.speaking[speakFrame(s, 9)];
          camera.fov = lerp(40, 34, punch);
          camera.updateProjectionMatrix();
          camera.position.set(0.08, lerp(1.6, 0.95, punch), lerp(2.8, 2.25, punch));
          camera.lookAt(0, 1.18, -0.5);
          camera.rotation.z += -0.12;
        }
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

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
