const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawTiger(ctx, x, y, sprawl) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 + sprawl * 0.35, 1 - sprawl * 0.45);

  // Body
  ctx.fillStyle = "#e8982e";
  ctx.strokeStyle = "#241c16";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(0, 0, 56, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Stripes
  ctx.strokeStyle = "#241c16";
  ctx.lineWidth = 4;
  for (const sx of [-26, -8, 12, 30]) {
    ctx.beginPath();
    ctx.moveTo(sx, -22);
    ctx.lineTo(sx - 4, 8);
    ctx.stroke();
  }

  // Goofy round head
  ctx.fillStyle = "#e8982e";
  ctx.beginPath();
  ctx.arc(-52, -16, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Wide comic eyes & grin
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-62, -22, 7, 0, Math.PI * 2);
  ctx.arc(-44, -22, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241c16";
  ctx.beginPath();
  ctx.arc(-62, -22, 3, 0, Math.PI * 2);
  ctx.arc(-44, -22, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-52, -6, 12, 0, Math.PI);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawMagpie(ctx, x, y, flutter) {
  ctx.save();
  ctx.translate(x, y + Math.sin(flutter) * 4);
  ctx.fillStyle = "#1e2430";
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 12, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f5ebd4";
  ctx.beginPath();
  ctx.ellipse(2, 3, 10, 6, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#1e2430";
  ctx.beginPath();
  ctx.arc(-14, -8, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".minhwa-canvas");
  const ctx = canvas.getContext("2d");
  const banner = root.querySelector(".minhwa-banner");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Indigo Silk Scroll Border & Hanji Paper
      ctx.fillStyle = "#2b4470";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#f5ebd4";
      ctx.fillRect(46, 26, W - 92, H - 52);
      ctx.strokeStyle = "#241c16";
      ctx.lineWidth = 2;
      ctx.strokeRect(46, 26, W - 92, H - 52);

      // 2. Red Sun & Pine Tree
      ctx.fillStyle = "#c92622";
      ctx.beginPath();
      ctx.arc(170, 115, 42, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#4a3222";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(90, 380);
      ctx.quadraticCurveTo(130, 210, 240, 145);
      ctx.stroke();

      ctx.fillStyle = "#2f5e38";
      for (const [px, py, pr] of [
        [210, 130, 44],
        [275, 145, 38],
        [155, 165, 36],
      ]) {
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Tiger pounce -> sprawl -> BBQ truce
      const pounce = clamp01((s - 0.9) / 1.1);
      const sprawl = smoothstep(1.9, 2.2, s) * (1 - smoothstep(2.7, 3.1, s));
      const truce = smoothstep(2.8, 3.4, s);

      let tx = 640 - pounce * 180 + truce * 80;
      let ty = 320 - Math.sin(pounce * Math.PI) * 110 + sprawl * 28;
      drawTiger(ctx, tx, ty, sprawl);

      const magpieFly = pounce > 0.2 ? Math.sin(clamp01((s - 1.1) / 1.4) * Math.PI) * -90 : 0;
      drawMagpie(ctx, 340 + truce * 30, 285 + magpieFly, s * 6);

      // 4. Charcoal BBQ Grill appears at truce
      if (truce > 0.02) {
        ctx.save();
        ctx.globalAlpha = truce;
        ctx.translate(480, 345);
        ctx.fillStyle = "#2b2623";
        ctx.beginPath();
        ctx.ellipse(0, 0, 48, 18, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ff772b";
        ctx.beginPath();
        ctx.ellipse(0, -2, 34, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        // Sizzling meat & steam
        ctx.fillStyle = "#b8442a";
        ctx.fillRect(-20, -10, 16, 10);
        ctx.fillRect(4, -10, 16, 10);
        ctx.restore();
      }

      // 5. DOM Shop Banner & Vermilion Seal
      const banIn = smoothstep(4.0, 4.8, s);
      banner.style.opacity = String(banIn);
      banner.style.transform = `translate(-50%, ${(1 - banIn) * 14}px)`;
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
