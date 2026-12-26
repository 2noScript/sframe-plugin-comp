const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function drawStainedSlice(ctx, cx, cy, r, angle, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.globalAlpha = alpha;

  // Outer green scalloped rind
  ctx.fillStyle = "#3fbf4a";
  ctx.strokeStyle = "#d4a017";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Lotus pink & cream stained-glass segments
  const segs = 8;
  const colors = ["#ff2e7a", "#b0003e", "#fff3c4", "#ffe0ea"];
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, r * 0.82, a0, a1);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "#d4a017";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Black seed dot
    const am = (a0 + a1) * 0.5;
    ctx.fillStyle = "#050505";
    ctx.beginPath();
    ctx.arc(Math.cos(am) * r * 0.45, Math.sin(am) * r * 0.45, 3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Top-left glass glare streak
  ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.72, Math.PI * 1.12, Math.PI * 1.38);
  ctx.stroke();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const fill = root.querySelector(".slider-fill");
  const knob = root.querySelector(".slider-knob");
  const sliceNum = root.querySelector(".slice-num");
  if (!canvas || !fill || !knob || !sliceNum) throw new Error("Missing Stained Glass elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const scanP = easeOut(t / 2.6);
      const fanP = easeOut((t - 2.6) / 1.8);

      const sliderPct = clamp01(t / 4.8) * 100;
      fill.style.width = `${sliderPct}%`;
      knob.style.left = `${sliderPct}%`;
      sliceNum.textContent = `SLICE ${String(Math.max(1, Math.floor(clamp01(t / 4.8) * 120))).padStart(3, "0")} / 120`;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, W, H);

      // Plum-red radial halo
      const halo = ctx.createRadialGradient(W * 0.5, H * 0.52, 10, W * 0.5, H * 0.52, 260);
      halo.addColorStop(0, "rgba(176, 0, 62, 0.35)");
      halo.addColorStop(1, "rgba(5, 5, 5, 0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);

      // Interface frame + viewfinder corners + left ruler
      ctx.strokeStyle = "#3a3a3a";
      ctx.lineWidth = 2;
      ctx.strokeRect(24, 18, W - 48, H - 36);

      ctx.strokeStyle = "#8a8a8a";
      ctx.lineWidth = 2;
      for (const [vx, vy, sx, sy] of [[240, 120, 1, 1], [720, 120, -1, 1], [240, 390, 1, -1], [720, 390, -1, -1]]) {
        ctx.beginPath();
        ctx.moveTo(vx, vy + sy * 18); ctx.lineTo(vx, vy); ctx.lineTo(vx + sx * 18, vy);
        ctx.stroke();
      }
      for (let y = 130; y <= 380; y += 15) {
        const long = (y - 130) % 75 === 0;
        ctx.beginPath(); ctx.moveTo(46, y); ctx.lineTo(46 + (long ? 16 : 8), y); ctx.stroke();
      }

      // Fanned stained-glass cross-section slices
      const count = 5;
      for (let i = 0; i < count; i++) {
        const spread = (i - 2) * 86 * fanP;
        const rot = (i - 2) * 0.14 * fanP;
        const alpha = i === 2 ? 1 : 0.35 + 0.55 * fanP;
        drawStainedSlice(ctx, W * 0.5 + spread, 262, 92 - Math.abs(i - 2) * 8, rot, alpha);
      }

      // Horizontal white scan plane
      if (t < 3.2) {
        const sy = 155 + scanP * 210;
        ctx.save();
        ctx.strokeStyle = "rgba(255, 255, 255, 0.28)";
        ctx.lineWidth = 14;
        ctx.beginPath(); ctx.moveTo(220, sy); ctx.lineTo(740, sy); ctx.stroke();
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      }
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
