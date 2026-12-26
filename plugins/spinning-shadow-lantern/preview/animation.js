const clamp01 = (v) => Math.max(0, Math.min(1, v));

function drawSilhouette(ctx, kind, x, y, scale, alpha, blurPx) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, 1);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#2a0b04";
  if (blurPx > 0) ctx.filter = `blur(${blurPx}px)`;

  if (kind === "vendor") {
    // Conical hat + shoulder pole
    ctx.beginPath();
    ctx.moveTo(-18, -32); ctx.lineTo(0, -48); ctx.lineTo(18, -32); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -24, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-10, -14, 20, 34);
    ctx.fillRect(-34, -12, 68, 4);
    ctx.fillRect(-34, -8, 12, 18);
    ctx.fillRect(22, -8, 12, 18);
  } else if (kind === "bike") {
    ctx.beginPath(); ctx.arc(-20, 12, 14, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(20, 12, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(-20, -2, 40, 5);
    ctx.fillRect(-8, -28, 14, 26);
    ctx.beginPath(); ctx.arc(0, -34, 8, 0, Math.PI * 2); ctx.fill();
  } else if (kind === "bag") {
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-10, -16); ctx.lineTo(-14, -28); ctx.lineTo(14, -28); ctx.lineTo(10, -16); ctx.closePath(); ctx.fill();
    // Wings
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.quadraticCurveTo(-44, -22, -48, -4); ctx.quadraticCurveTo(-32, 10, -18, 8); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(18, 0); ctx.quadraticCurveTo(44, -22, 48, -4); ctx.quadraticCurveTo(32, 10, 18, 8); ctx.fill();
    ctx.fillStyle = "#f9cf86";
    ctx.font = "900 18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("$", 0, 12);
  } else {
    // House
    ctx.fillRect(-24, -10, 48, 34);
    ctx.beginPath();
    ctx.moveTo(-30, -10); ctx.lineTo(0, -34); ctx.lineTo(30, -10); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const pills = Array.from(root.querySelectorAll(".ms-pill"));
  if (!canvas || pills.length === 0) throw new Error("Missing Lantern elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const kinds = ["vendor", "bike", "house", "bag"];

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const activeIdx = Math.min(3, Math.floor(t / 1.45));
      pills.forEach((p, idx) => p.classList.toggle("active", idx === activeIdx));

      ctx.clearRect(0, 0, W, H);
      const cx = W * 0.5;
      const cy = H * 0.66;

      // Warm candlelight paper wall
      const bg = ctx.createRadialGradient(cx, cy, 20, cx, cy, W * 0.62);
      bg.addColorStop(0, "#fff2c9");
      bg.addColorStop(0.28, "#f9cf86");
      bg.addColorStop(0.62, "#d9763a");
      bg.addColorStop(1, "#5e1d0b");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Fanning shadow rays from lantern ribs
      ctx.save();
      ctx.fillStyle = "rgba(42, 11, 4, 0.14)";
      for (let i = -3; i <= 3; i++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(i * 0.24 + Math.sin(t * 0.8) * 0.03);
        ctx.fillRect(-10, -360, 20, 360);
        ctx.restore();
      }
      ctx.restore();

      // Two counter-rotating rings of silhouette shadows
      const angle = t * 0.95;
      for (let i = 0; i < kinds.length; i++) {
        const a = angle + (i / kinds.length) * Math.PI * 2;
        const depth = Math.cos(a); // +1 near, -1 far
        const sx = cx + Math.sin(a) * 290;
        const sy = 210 - depth * 28;
        const squish = Math.max(0.35, Math.abs(Math.cos(a * 0.5)));
        const isNear = depth >= 0;
        drawSilhouette(ctx, kinds[i], sx, sy, squish, isNear ? 0.88 : 0.45, isNear ? 0 : 4);
      }

      // Revolving hexagonal red-paper lantern
      const sway = Math.sin(t * 1.6) * 0.04;
      ctx.save();
      ctx.translate(cx, 375);
      ctx.rotate(sway);

      // Inner candle glow
      const glow = ctx.createRadialGradient(0, 0, 10, 0, 0, 160);
      glow.addColorStop(0, "rgba(255, 240, 180, 0.85)");
      glow.addColorStop(1, "rgba(255, 240, 180, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, 0, 160, 0, Math.PI * 2);
      ctx.fill();

      // Hanging string
      ctx.strokeStyle = "#3a1206";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(0, -68); ctx.stroke();

      // Body
      const lg = ctx.createLinearGradient(-85, 0, 85, 0);
      lg.addColorStop(0, "#a3220f");
      lg.addColorStop(0.25, "#f0582a");
      lg.addColorStop(0.5, "#ffb36a");
      lg.addColorStop(0.75, "#f0582a");
      lg.addColorStop(1, "#a3220f");
      ctx.fillStyle = lg;
      ctx.fillRect(-82, -52, 164, 104);

      // Top & bottom caps
      ctx.fillStyle = "#6b1a0c";
      ctx.beginPath(); ctx.moveTo(-92, -52); ctx.lineTo(-65, -70); ctx.lineTo(65, -70); ctx.lineTo(92, -52); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(-92, 52); ctx.lineTo(-65, 70); ctx.lineTo(65, 70); ctx.lineTo(92, 52); ctx.closePath(); ctx.fill();

      // Bamboo ribs
      ctx.strokeStyle = "#e0a02a";
      ctx.lineWidth = 4;
      for (const rx of [-82, -41, 0, 41, 82]) {
        ctx.beginPath(); ctx.moveTo(rx, -52); ctx.lineTo(rx, 52); ctx.stroke();
      }
      ctx.strokeRect(-82, -52, 164, 104);

      // Red tassels
      for (const tx of [-52, 0, 52]) {
        ctx.fillStyle = "#e0a02a";
        ctx.beginPath(); ctx.arc(tx, 74, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#d62a16";
        ctx.fillRect(tx - 4, 78, 8, 34);
      }
      ctx.restore();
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
