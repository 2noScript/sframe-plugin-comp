const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function seeded(i) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawGoldMask(ctx, x, y, scale, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Feathers on left
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(-52, -16);
    ctx.rotate(-0.6 - i * 0.28);
    ctx.fillStyle = i === 1 ? "#fff0a8" : "#d4af37";
    ctx.beginPath();
    ctx.ellipse(-28, 0, 34, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Mask body
  const gold = ctx.createLinearGradient(-64, -30, 64, 30);
  gold.addColorStop(0, "#8f6b1e");
  gold.addColorStop(0.35, "#fff0a8");
  gold.addColorStop(0.65, "#d4af37");
  gold.addColorStop(1, "#7a5812");

  ctx.shadowColor = "rgba(255, 232, 163, 0.5)";
  ctx.shadowBlur = 18;
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(0, -24);
  ctx.bezierCurveTo(36, -34, 68, -18, 66, 8);
  ctx.bezierCurveTo(60, 28, 22, 26, 0, 12);
  ctx.bezierCurveTo(-22, 26, -60, 28, -66, 8);
  ctx.bezierCurveTo(-68, -18, -36, -34, 0, -24);
  ctx.closePath();
  ctx.fill();

  // Eye cutouts
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#14060b";
  for (const ex of [-25, 25]) {
    ctx.beginPath();
    ctx.ellipse(ex, -2, 15, 9, ex < 0 ? 0.16 : -0.16, 0, Math.PI * 2);
    ctx.fill();
  }

  // Filigree crest jewel
  ctx.fillStyle = "#e8486b";
  ctx.beginPath();
  ctx.moveTo(0, -28);
  ctx.lineTo(7, -18);
  ctx.lineTo(0, -8);
  ctx.lineTo(-7, -18);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".opera-canvas");
  const ctx = canvas.getContext("2d");
  const copy = root.querySelector(".opera-copy");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Deep backstage void
      ctx.fillStyle = "#14060b";
      ctx.fillRect(0, 0, W, H);

      // 2. Warm spotlight cone & floor pool
      const spot = ctx.createRadialGradient(W * 0.5, H * 0.43, 18, W * 0.5, H * 0.43, 210);
      spot.addColorStop(0, "rgba(255, 232, 163, 0.36)");
      spot.addColorStop(0.65, "rgba(212, 175, 55, 0.14)");
      spot.addColorStop(1, "rgba(20, 6, 11, 0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(255, 232, 163, 0.28)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(W * 0.5, H * 0.43, 145, 0, Math.PI * 2);
      ctx.stroke();

      // 3. Gold Feathered Mask hovers then ascends out
      const maskAscend = smoothstep(3.5, 4.7, s);
      const maskY = H * 0.43 + Math.sin(s * 2.4) * 7 - maskAscend * 290;
      const maskAlpha = 1 - smoothstep(4.2, 4.7, s);
      drawGoldMask(ctx, W * 0.5, maskY, 1.08, maskAlpha);

      // 4. Drifting Rose Petals
      for (let i = 0; i < 16; i++) {
        const px = W * 0.25 + seeded(i * 3 + 1) * W * 0.5 + Math.sin(s * 2 + i) * 18;
        const py = ((s * (46 + seeded(i * 3 + 2) * 38) + seeded(i * 3 + 3) * H) % (H + 40)) - 20;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate(s * 1.4 + i);
        ctx.fillStyle = i % 2 === 0 ? "#e8486b" : "#b81d42";
        ctx.beginPath();
        ctx.ellipse(0, 0, 7, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Parting Crimson Velvet Curtains
      const part = smoothstep(0.3, 2.0, s);
      const openW = 145 + (1 - part) * 340;
      for (const side of [-1, 1]) {
        const x0 = side < 0 ? 0 : W;
        const dir = side < 0 ? 1 : -1;
        const grad = ctx.createLinearGradient(x0, 0, x0 + dir * openW, 0);
        grad.addColorStop(0, "#450612");
        grad.addColorStop(0.55, "#8c1226");
        grad.addColorStop(1, "#3a040e");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(x0, 0);
        ctx.lineTo(x0 + dir * openW, 0);
        ctx.quadraticCurveTo(x0 + dir * (openW - 34), H * 0.5, x0 + dir * (openW + 12), H);
        ctx.lineTo(x0, H);
        ctx.closePath();
        ctx.fill();

        // Gold curtain trim
        ctx.strokeStyle = "#d4af37";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x0 + dir * openW, 0);
        ctx.quadraticCurveTo(x0 + dir * (openW - 34), H * 0.5, x0 + dir * (openW + 12), H);
        ctx.stroke();
      }

      // 6. Gilded Proscenium Frame
      const frameGrad = ctx.createLinearGradient(0, 0, W, H);
      frameGrad.addColorStop(0, "#8f6b1e");
      frameGrad.addColorStop(0.35, "#fff0a8");
      frameGrad.addColorStop(0.65, "#d4af37");
      frameGrad.addColorStop(1, "#7a5812");
      ctx.strokeStyle = frameGrad;
      ctx.lineWidth = 18;
      ctx.strokeRect(9, 9, W - 18, H - 18);

      // 7. DOM Event Lockup
      const copyIn = smoothstep(3.9, 4.9, s);
      copy.style.opacity = String(copyIn);
      copy.style.transform = `translateY(${(1 - copyIn) * 14}px)`;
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
