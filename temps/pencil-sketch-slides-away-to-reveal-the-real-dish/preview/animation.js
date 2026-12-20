const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawRealRamen(ctx, cx, cy, s) {
  // Wooden table planks
  ctx.fillStyle = "#5e3820";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#472916";
  ctx.lineWidth = 2;
  for (let y = 60; y < H; y += 90) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Bowl shadow
  ctx.fillStyle = "rgba(20, 8, 2, 0.45)";
  ctx.beginPath();
  ctx.arc(cx + 8, cy + 12, 148, 0, Math.PI * 2);
  ctx.fill();

  // Ceramic bowl
  ctx.fillStyle = "#1e242e";
  ctx.beginPath();
  ctx.arc(cx, cy, 142, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#394252";
  ctx.lineWidth = 6;
  ctx.stroke();

  // Golden broth
  const broth = ctx.createRadialGradient(cx, cy, 20, cx, cy, 126);
  broth.addColorStop(0, "#f2b24b");
  broth.addColorStop(1, "#c4711d");
  ctx.fillStyle = broth;
  ctx.beginPath();
  ctx.arc(cx, cy, 126, 0, Math.PI * 2);
  ctx.fill();

  // Wavy noodles
  ctx.strokeStyle = "#ffe599";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    for (let x = -70; x <= 70; x += 10) {
      const ny = cy + 28 + i * 10 + Math.sin(x * 0.14 + i) * 5;
      if (x === -70) ctx.moveTo(cx + x, ny);
      else ctx.lineTo(cx + x, ny);
    }
    ctx.stroke();
  }

  // Chashu pork slices
  for (const [px, py] of [
    [cx - 48, cy - 42],
    [cx - 12, cy - 60],
  ]) {
    ctx.fillStyle = "#b85c42";
    ctx.beginPath();
    ctx.arc(px, py, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f2c6b4";
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft-boiled Ajitama egg
  ctx.fillStyle = "#fff9ec";
  ctx.beginPath();
  ctx.ellipse(cx + 52, cy - 28, 28, 22, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff9914";
  ctx.beginPath();
  ctx.arc(cx + 52, cy - 28, 12, 0, Math.PI * 2);
  ctx.fill();

  // Scallion rings
  ctx.strokeStyle = "#4ca64c";
  ctx.lineWidth = 4;
  for (const [sx, sy] of [
    [cx - 10, cy + 5],
    [cx + 15, cy + 16],
    [cx - 32, cy + 18],
  ]) {
    ctx.beginPath();
    ctx.arc(sx, sy, 7, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Chopsticks lifting noodle
  ctx.strokeStyle = "#2b190d";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(cx + 42, cy + 24);
  ctx.lineTo(cx + 210, cy - 60);
  ctx.moveTo(cx + 48, cy + 36);
  ctx.lineTo(cx + 216, cy - 42);
  ctx.stroke();

  // Rising steam
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = "rgba(255, 250, 240, 0.32)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    for (let y = 0; y <= 65; y += 6) {
      const sx = cx - 40 + i * 40 + Math.sin(y * 0.08 - s * 3 + i) * 10;
      const sy = cy - 20 - y;
      if (y === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.stroke();
  }
}

function drawPencilOverlay(ctx, cx, cy, drawProg, slideX) {
  ctx.save();
  ctx.translate(slideX, 0);

  // Paper shadow & sheet
  ctx.shadowColor = "rgba(0, 0, 0, 0.35)";
  ctx.shadowBlur = 24;
  ctx.fillStyle = "#faf7ee";
  ctx.fillRect(0, 0, W, H);
  ctx.shadowBlur = 0;

  // Ruled notebook lines
  ctx.strokeStyle = "#c4d4e6";
  ctx.lineWidth = 1;
  for (let y = 40; y < H; y += 28) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#e6a8a8";
  ctx.beginPath();
  ctx.moveTo(92, 0);
  ctx.lineTo(92, H);
  ctx.stroke();

  // Progressive graphite strokes matching real dish 1:1
  ctx.strokeStyle = "#3b3b40";
  ctx.lineCap = "round";
  const pBowl = clamp01(drawProg / 0.45);
  const pToppings = clamp01((drawProg - 0.35) / 0.45);
  const pSticks = clamp01((drawProg - 0.7) / 0.3);

  if (pBowl > 0) {
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 142, 0, Math.PI * 2 * pBowl);
    ctx.stroke();
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, 126, 0, Math.PI * 2 * pBowl);
    ctx.stroke();
  }
  if (pToppings > 0) {
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx - 48, cy - 42, 28, 0, Math.PI * 2 * pToppings);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx - 12, cy - 60, 28, 0, Math.PI * 2 * pToppings);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 52, cy - 28, 28, 22, 0.3, 0, Math.PI * 2 * pToppings);
    ctx.stroke();
  }
  if (pSticks > 0) {
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + 42, cy + 24);
    ctx.lineTo(cx + 42 + 168 * pSticks, cy + 24 - 84 * pSticks);
    ctx.moveTo(cx + 48, cy + 36);
    ctx.lineTo(cx + 48 + 168 * pSticks, cy + 36 - 78 * pSticks);
    ctx.stroke();
  }

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".sketch-canvas");
  const ctx = canvas.getContext("2d");
  const togSketch = root.querySelector(".tog-sketch");
  const togReal = root.querySelector(".tog-real");
  const words = Array.from(root.querySelectorAll(".sketch-caption span"));

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const cx = W * 0.5;
      const cy = H * 0.46;

      drawRealRamen(ctx, cx, cy, s);

      const drawProg = smoothstep(0.1, 2.1, s);
      const slide = smoothstep(2.2, 3.4, s);
      if (slide < 0.999) {
        drawPencilOverlay(ctx, cx, cy, drawProg, slide * (W + 40));
      }

      const isReal = slide > 0.5;
      togSketch.classList.toggle("is-active", !isReal);
      togReal.classList.toggle("is-active", isReal);

      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 3.5);
        const p = smoothstep(t0, t0 + 0.35, s);
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 8}px)`;
      });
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
