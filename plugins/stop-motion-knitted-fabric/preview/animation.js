const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function buildKnitPattern(lightHex, darkHex) {
  const tile = document.createElement("canvas");
  tile.width = 16;
  tile.height = 14;
  const c = tile.getContext("2d");
  c.fillStyle = darkHex;
  c.fillRect(0, 0, 16, 14);
  c.strokeStyle = lightHex;
  c.lineWidth = 3.2;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(2, 2);
  c.lineTo(8, 11);
  c.lineTo(14, 2);
  c.stroke();
  return tile;
}

function drawCrochetSun(ctx, cx, cy, r, rot) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  const petals = 14;
  ctx.fillStyle = "#f4cc46";
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.ellipse(r * 0.85, 0, r * 0.36, r * 0.16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#ffe066";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#d99b26";
  ctx.lineWidth = 3;
  ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawYarnCloud(ctx, x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.shadowColor = "rgba(30, 70, 110, 0.16)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#fbf6ec";
  for (const [px, py, pr] of [
    [-34, 8, 22],
    [-12, -8, 28],
    [18, -6, 26],
    [40, 10, 20],
    [4, 12, 24],
  ]) {
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawWoolSheep(ctx, x, y, q) {
  ctx.save();
  ctx.translate(x, y);
  const bob = Math.abs(Math.sin(q * 8)) * -5;
  ctx.translate(0, bob);

  // Legs
  ctx.strokeStyle = "#6b4429";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  const stride = Math.sin(q * 8) * 10;
  for (const [lx, off] of [
    [-22, stride],
    [-10, -stride],
    [12, -stride],
    [24, stride],
  ]) {
    ctx.beginPath();
    ctx.moveTo(lx, 18);
    ctx.lineTo(lx + off * 0.5, 42);
    ctx.stroke();
  }

  // Fluffy fleece body
  ctx.fillStyle = "#fbf6ec";
  ctx.shadowColor = "rgba(46, 32, 24, 0.25)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 4;
  for (const [fx, fy, fr] of [
    [-24, 4, 18],
    [-8, -10, 22],
    [14, -8, 22],
    [26, 6, 17],
    [4, 10, 22],
    [-14, 12, 18],
  ]) {
    ctx.beginPath();
    ctx.arc(fx, fy, fr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.shadowBlur = 0;

  // Head + pink ears
  ctx.save();
  ctx.translate(34, -8);
  ctx.fillStyle = "#6b4429";
  ctx.beginPath();
  ctx.ellipse(-10, -6, 10, 5, -0.5, 0, Math.PI * 2);
  ctx.ellipse(10, -6, 10, 5, 0.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f29ea6";
  ctx.beginPath();
  ctx.ellipse(-10, -5, 6, 3, -0.5, 0, Math.PI * 2);
  ctx.ellipse(10, -5, 6, 3, 0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#6b4429";
  ctx.beginPath();
  ctx.ellipse(0, 2, 15, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fbf6ec";
  ctx.beginPath();
  ctx.arc(5, -2, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".knit-canvas");
  const ctx = canvas.getContext("2d");
  const label = root.querySelector(".knit-label");

  const skyPat = ctx.createPattern(buildKnitPattern("#88c8ee", "#63aad8"), "repeat");
  const hill1Pat = ctx.createPattern(buildKnitPattern("#6ec056", "#4f9a3a"), "repeat");
  const hill2Pat = ctx.createPattern(buildKnitPattern("#4e993c", "#347026"), "repeat");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      // 12fps stop-motion quantization
      const q = Math.floor(s * 12) / 12;

      // 1. Knitted Sky
      ctx.fillStyle = skyPat;
      ctx.fillRect(0, 0, W, H);

      // 2. Crochet Doily Sun rising
      const sunRise = smoothstep(0.2, 2.0, q);
      drawCrochetSun(ctx, 250, 310 - sunRise * 165, 58 * (0.6 + sunRise * 0.4), q * 0.25);

      // 3. Fluffy Yarn Clouds
      drawYarnCloud(ctx, 130 + q * 8, 95, 0.9);
      drawYarnCloud(ctx, 480 + q * 6, 82, 1.05);

      // 4. Layered Knitted Hills
      ctx.fillStyle = hill1Pat;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) {
        ctx.lineTo(x, 295 + Math.sin(x * 0.006 + 0.5) * 32);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = hill2Pat;
      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 20) {
        ctx.lineTo(x, 360 + Math.cos(x * 0.005) * 24);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fill();

      // 5. Trotting Wool Sheep
      const sheepWalk = clamp01((q - 0.5) / 4.2);
      const sx = 190 + sheepWalk * 490;
      const sy = 330 + Math.cos(sx * 0.005) * 18;
      drawWoolSheep(ctx, sx, sy, q);

      // 6. Multicolor Granny-Square Blanket Border along bottom
      const sqSize = 80;
      const colors = [
        ["#d94e4e", "#f4cc46", "#fbf6ec"],
        ["#3b7aa8", "#f4cc46", "#5ba646"],
        ["#f29ea6", "#d94e4e", "#fbf6ec"],
      ];
      for (let i = 0; i < 12; i++) {
        const bx = i * sqSize;
        const by = H - sqSize;
        const pal = colors[i % colors.length];
        ctx.fillStyle = pal[0];
        ctx.fillRect(bx, by, sqSize, sqSize);
        ctx.fillStyle = pal[1];
        ctx.fillRect(bx + 14, by + 14, sqSize - 28, sqSize - 28);
        ctx.fillStyle = pal[2];
        ctx.fillRect(bx + 28, by + 28, sqSize - 56, sqSize - 56);
        ctx.strokeStyle = "#2e2018";
        ctx.lineWidth = 2;
        ctx.strokeRect(bx, by, sqSize, sqSize);
      }

      // 7. DOM Woven Fabric Label
      const labIn = smoothstep(3.8, 4.7, s);
      label.style.opacity = String(labIn);
      label.style.transform = `rotate(1.5deg) translateY(${(1 - labIn) * -14}px)`;
    },
    dispose() {},
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
