import * as THREE from "three";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function paintAzulejoScene(variant) {
  const W = 960;
  const H = 540;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // Glaze white base
  ctx.fillStyle = "#F4F6FB";
  ctx.fillRect(0, 0, W, H);

  // Cobalt border strip (left/right/top/bottom)
  const bx = 78;
  const by = 48;
  ctx.strokeStyle = "#2E4FB8";
  ctx.lineWidth = 3;
  ctx.strokeRect(bx, by, W - bx * 2, H - by * 2);

  // Vine & leaf motifs along left/right border
  for (let side = 0; side < 2; side++) {
    const cx = side === 0 ? 39 : W - 39;
    ctx.strokeStyle = "#2E4FB8";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let y = 50; y <= H - 50; y += 6) {
      const x = cx + Math.sin(y * 0.065 + side * Math.PI) * 14;
      if (y === 50) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    for (let y = 70; y <= H - 70; y += 36) {
      const dir = ((y / 36) % 2 === 0 ? 1 : -1) * (side === 0 ? 1 : -1);
      ctx.fillStyle = "#5B78CF";
      ctx.beginPath();
      ctx.ellipse(cx + dir * 12, y, 10, 4.5, dir * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1F3A8F";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // 4 Corner Rosettes
  const corners = [
    [39, 28],
    [W - 39, 28],
    [39, H - 28],
    [W - 39, H - 28],
  ];
  for (const [rx, ry] of corners) {
    for (let k = 0; k < 8; k++) {
      const a = (k * Math.PI) / 4;
      ctx.fillStyle = k % 2 === 0 ? "#2E4FB8" : "#5B78CF";
      ctx.beginPath();
      ctx.ellipse(rx + Math.cos(a) * 11, ry + Math.sin(a) * 11, 7, 3.2, a, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#1F3A8F";
    ctx.beginPath();
    ctx.arc(rx, ry, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Top & bottom swirling cloud strip
  for (let row = 0; row < 2; row++) {
    const sy = row === 0 ? 24 : H - 24;
    ctx.strokeStyle = "#2E4FB8";
    ctx.lineWidth = 2;
    for (let x = 90; x < W - 90; x += 64) {
      ctx.beginPath();
      ctx.arc(x, sy, 12, 0, Math.PI * 1.4);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + 28, sy, 9, Math.PI, Math.PI * 2.4);
      ctx.stroke();
    }
  }

  // Inner painting background
  ctx.save();
  ctx.beginPath();
  ctx.rect(bx + 2, by + 2, W - (bx + 2) * 2, H - (by + 2) * 2);
  ctx.clip();

  // Deep cobalt wall
  ctx.fillStyle = "#2E4FB8";
  ctx.fillRect(bx, by, W - bx * 2, H - by * 2);

  // Brush hatching on cobalt wall
  ctx.strokeStyle = "rgba(31, 58, 143, 0.35)";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 360; i++) {
    const hx = bx + hash(i * 3.1) * (W - bx * 2);
    const hy = by + hash(i * 7.3) * (H - by * 2);
    const len = 14 + hash(i * 11.7) * 26;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx, hy + len);
    ctx.stroke();
  }

  // Perspective checkerboard floor
  const floorY = 392;
  ctx.fillStyle = "#F4F6FB";
  ctx.fillRect(bx, floorY, W - bx * 2, H - by - floorY);
  const cols = 12;
  const rows = 5;
  for (let r = 0; r < rows; r++) {
    const y0 = floorY + (r / rows) * (H - by - floorY);
    const y1 = floorY + ((r + 1) / rows) * (H - by - floorY);
    const p0 = 0.65 + (r / rows) * 0.35;
    const p1 = 0.65 + ((r + 1) / rows) * 0.35;
    for (let c = 0; c < cols; c++) {
      if ((r + c) % 2 === 0) {
        const u0 = (c / cols - 0.5) * (W - bx * 2);
        const u1 = ((c + 1) / cols - 0.5) * (W - bx * 2);
        ctx.fillStyle = "#2E4FB8";
        ctx.beginPath();
        ctx.moveTo(W / 2 + u0 * p0, y0);
        ctx.lineTo(W / 2 + u1 * p0, y0);
        ctx.lineTo(W / 2 + u1 * p1, y1);
        ctx.lineTo(W / 2 + u0 * p1, y1);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  // Arched window
  const wx = W / 2;
  const wy = 230;
  const ww = 340;
  const wh = 250;
  ctx.save();
  ctx.beginPath();
  ctx.arc(wx, wy - 10, ww / 2, Math.PI, 0);
  ctx.lineTo(wx + ww / 2, wy + wh / 2);
  ctx.lineTo(wx - ww / 2, wy + wh / 2);
  ctx.closePath();
  ctx.fillStyle = "#F4F6FB";
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = "#1F3A8F";
  ctx.stroke();
  ctx.clip();

  // Window sky hatching & clouds
  ctx.strokeStyle = "#A9B9E8";
  ctx.lineWidth = 1.4;
  for (let y = 60; y < 240; y += 8) {
    ctx.beginPath();
    ctx.moveTo(wx - ww / 2, y);
    ctx.lineTo(wx + ww / 2, y);
    ctx.stroke();
  }

  // Cloud clusters
  ctx.fillStyle = "#F4F6FB";
  ctx.strokeStyle = "#5B78CF";
  ctx.lineWidth = 2;
  const cloudShift = variant === 0 ? 0 : 48;
  for (const [cx, cy, cr] of [
    [wx - 90 + cloudShift, 130, 26],
    [wx - 64 + cloudShift, 122, 32],
    [wx - 36 + cloudShift, 132, 24],
    [wx + 75 - cloudShift * 0.6, 112, 22],
    [wx + 100 - cloudShift * 0.6, 116, 18],
  ]) {
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Sea waves (repeated half-circles)
  for (let wyRow = 250; wyRow < 370; wyRow += 18) {
    ctx.fillStyle = wyRow % 36 === 0 ? "#2E4FB8" : "#5B78CF";
    ctx.fillRect(wx - ww / 2, wyRow, ww, 24);
    ctx.strokeStyle = "#F4F6FB";
    ctx.lineWidth = 2;
    for (let x = wx - ww / 2; x < wx + ww / 2 + 24; x += 24) {
      ctx.beginPath();
      ctx.arc(x, wyRow, 12, 0, Math.PI);
      ctx.stroke();
    }
  }

  if (variant === 0) {
    // Sailing ship in the distance
    const sx = wx + 54;
    const sy = 252;
    ctx.fillStyle = "#1F3A8F";
    ctx.beginPath();
    ctx.moveTo(sx - 34, sy);
    ctx.lineTo(sx + 34, sy);
    ctx.lineTo(sx + 22, sy + 14);
    ctx.lineTo(sx - 24, sy + 14);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#1F3A8F";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx, sy - 58);
    ctx.stroke();

    ctx.fillStyle = "#F4F6FB";
    ctx.beginPath();
    ctx.moveTo(sx + 2, sy - 54);
    ctx.quadraticCurveTo(sx + 32, sy - 30, sx + 2, sy - 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#5B78CF";
    ctx.beginPath();
    ctx.moveTo(sx - 2, sy - 46);
    ctx.quadraticCurveTo(sx - 24, sy - 26, sx - 2, sy - 10);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else {
    // Flying seabirds after flip
    ctx.strokeStyle = "#1F3A8F";
    ctx.lineWidth = 2.4;
    for (const [bxPos, byPos, s] of [
      [wx - 45, 165, 1],
      [wx + 20, 148, 0.85],
      [wx + 70, 178, 0.75],
    ]) {
      ctx.beginPath();
      ctx.moveTo(bxPos - 14 * s, byPos + 4 * s);
      ctx.quadraticCurveTo(bxPos - 6 * s, byPos - 8 * s, bxPos, byPos);
      ctx.quadraticCurveTo(bxPos + 6 * s, byPos - 8 * s, bxPos + 14 * s, byPos + 4 * s);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Character silhouette (back turned, looking out window)
  const gx = wx - 40;
  const gy = 398;
  ctx.fillStyle = "#F4F6FB";
  ctx.strokeStyle = "#1F3A8F";
  ctx.lineWidth = 3.2;

  if (variant === 0) {
    // Seated girl
    ctx.beginPath();
    ctx.moveTo(gx - 28, gy);
    ctx.quadraticCurveTo(gx - 24, gy - 58, gx - 10, gy - 72);
    ctx.lineTo(gx + 14, gy - 72);
    ctx.quadraticCurveTo(gx + 28, gy - 42, gx + 34, gy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Head & bun
    ctx.fillStyle = "#1F3A8F";
    ctx.beginPath();
    ctx.arc(gx + 2, gy - 88, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(gx + 2, gy - 104, 7, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Standing girl waving right arm
    ctx.beginPath();
    ctx.moveTo(gx - 30, gy + 18);
    ctx.quadraticCurveTo(gx - 20, gy - 70, gx - 12, gy - 92);
    ctx.lineTo(gx + 14, gy - 92);
    ctx.quadraticCurveTo(gx + 24, gy - 68, gx + 32, gy + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Raised waving arm
    ctx.beginPath();
    ctx.moveTo(gx + 13, gy - 84);
    ctx.quadraticCurveTo(gx + 36, gy - 104, gx + 42, gy - 132);
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#F4F6FB";
    ctx.stroke();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#1F3A8F";
    ctx.stroke();
    // Head & bun
    ctx.fillStyle = "#1F3A8F";
    ctx.beginPath();
    ctx.arc(gx + 1, gy - 109, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(gx + 1, gy - 125, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  return canvas;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");

  const defEl = root.querySelector("[data-def]");
  const keywordEl = root.querySelector("[data-keyword]");
  const cartoucheEl = root.querySelector("[data-cartouche]");
  const bannerEl = root.querySelector("[data-banner]");
  const fullDef = defEl ? defEl.textContent : "";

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
  scene.background = new THREE.Color("#1F3A8F");

  const camera = new THREE.PerspectiveCamera(34, canvas.width / canvas.height, 0.1, 100);
  camera.position.set(0, 0, 10.6);

  const keyLight = new THREE.DirectionalLight("#FFFFFF", 2.1);
  keyLight.position.set(3.5, 4.5, 8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  scene.add(keyLight);
  scene.add(new THREE.HemisphereLight("#F4F6FB", "#1F3A8F", 1.25));

  const texFront = new THREE.CanvasTexture(paintAzulejoScene(0));
  texFront.colorSpace = THREE.SRGBColorSpace;
  const texBack = new THREE.CanvasTexture(paintAzulejoScene(1));
  texBack.colorSpace = THREE.SRGBColorSpace;

  const COLS = 12;
  const ROWS = 7;
  const wallW = 9.6;
  const wallH = 5.4;
  const cellW = wallW / COLS;
  const cellH = wallH / ROWS;
  const gap = 0.025;

  const tiles = [];
  const edgeMat = new THREE.MeshStandardMaterial({ color: "#D8DCE6", roughness: 0.7 });

  // Grout backing wall
  const groutWall = new THREE.Mesh(
    new THREE.PlaneGeometry(wallW + 0.4, wallH + 0.4),
    new THREE.MeshStandardMaterial({ color: "#D8DCE6", roughness: 0.85 })
  );
  groutWall.position.z = -0.09;
  groutWall.receiveShadow = true;
  scene.add(groutWall);

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const isBorder = r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1;
      const u0 = c / COLS;
      const u1 = (c + 1) / COLS;
      const v0 = 1 - (r + 1) / ROWS;
      const v1 = 1 - r / ROWS;

      const makeFaceGeo = (mirrorU) => {
        const g = new THREE.PlaneGeometry(cellW - gap, cellH - gap);
        const uv = g.attributes.uv;
        const ua = mirrorU ? u1 : u0;
        const ub = mirrorU ? u0 : u1;
        uv.setXY(0, ua, v1);
        uv.setXY(1, ub, v1);
        uv.setXY(2, ua, v0);
        uv.setXY(3, ub, v0);
        return g;
      };

      const brightness = 0.94 + hash(r * 31 + c * 17) * 0.12;
      const tint = new THREE.Color().setRGB(brightness, brightness, Math.min(1, brightness + 0.02));

      const frontMat = new THREE.MeshStandardMaterial({
        map: texFront,
        color: tint,
        roughness: 0.25,
        metalness: 0.05,
      });
      const backMat = new THREE.MeshStandardMaterial({
        map: texBack,
        color: tint,
        roughness: 0.25,
        metalness: 0.05,
      });

      const hinge = new THREE.Group();
      hinge.position.set(
        (c + 0.5 - COLS / 2) * cellW,
        (ROWS / 2 - r - 0.5) * cellH,
        0
      );

      const core = new THREE.Mesh(
        new THREE.BoxGeometry(cellW - gap, cellH - gap, 0.08),
        edgeMat
      );
      core.castShadow = true;
      core.receiveShadow = true;
      hinge.add(core);

      const frontFace = new THREE.Mesh(makeFaceGeo(false), frontMat);
      frontFace.position.z = 0.042;
      hinge.add(frontFace);

      const backFace = new THREE.Mesh(makeFaceGeo(true), backMat);
      backFace.position.z = -0.042;
      backFace.rotation.y = Math.PI;
      hinge.add(backFace);

      scene.add(hinge);
      tiles.push({
        hinge,
        isBorder,
        delay: 2.3 + c * 0.11 + r * 0.035,
      });
    }
  }

  // Diagonal glaze glint sweep plane
  const glintGeo = new THREE.PlaneGeometry(2.2, 12);
  const glintMat = new THREE.MeshBasicMaterial({
    color: "#FFFFFF",
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  const glint = new THREE.Mesh(glintGeo, glintMat);
  glint.rotation.z = -0.45;
  glint.position.set(-7, 0, 0.25);
  scene.add(glint);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Cartouche & typewriter definition
      if (keywordEl) {
        const kwP = clamp((t - 0.25) / 0.55);
        keywordEl.style.clipPath = `inset(0 ${(1 - kwP) * 100}% 0 0)`;
      }
      if (cartoucheEl) {
        const cP = easeInOutCubic(clamp(t / 0.45));
        cartoucheEl.style.opacity = String(cP);
        cartoucheEl.style.transform = `translateY(${(1 - cP) * -10}px)`;
      }
      if (defEl && bannerEl) {
        const bP = easeInOutCubic(clamp((t - 0.8) / 0.4));
        bannerEl.style.opacity = String(bP);
        const chars = Math.floor(clamp((t - 0.9) / 1.3) * fullDef.length);
        defEl.textContent = fullDef.slice(0, chars);
      }

      // Column-by-column tile flip wave
      for (const tile of tiles) {
        if (tile.isBorder) continue;
        const p = easeInOutCubic(clamp((t - tile.delay) / 0.65));
        tile.hinge.rotation.y = Math.PI * p;
        tile.hinge.position.z = Math.sin(p * Math.PI) * 0.28;
      }

      // Glaze glint sweep at 4.7s -> 5.9s
      const gp = clamp((t - 4.7) / 1.1);
      if (gp > 0 && gp < 1) {
        glint.position.x = -7.5 + easeInOutCubic(gp) * 15;
        glintMat.opacity = Math.sin(gp * Math.PI) * 0.32;
      } else {
        glintMat.opacity = 0;
      }

      // Subtle camera push-in & gentle sway
      const camZ = 10.6 - clamp(t / 6.0) * 0.35;
      camera.position.set(Math.sin(t * 0.6) * 0.14, Math.cos(t * 0.45) * 0.06, camZ);
      camera.lookAt(0, 0, 0);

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
        m.dispose?.();
      }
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
