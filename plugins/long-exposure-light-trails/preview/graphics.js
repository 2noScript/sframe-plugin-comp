const seeded = (i) => {
  const v = Math.sin(i * 191.73 + 29.11) * 43758.5453;
  return v - Math.floor(v);
};

// Single-stroke geometric polyline glyphs for "DANCE"
const GLYPHS = {
  D: [[[0, 0], [0, 1], [0.65, 0.92], [0.9, 0.5], [0.65, 0.08], [0, 0]]],
  A: [[[0, 1], [0.45, 0], [0.9, 1]], [[0.2, 0.65], [0.7, 0.65]]],
  N: [[[0, 1], [0, 0], [0.85, 1], [0.85, 0]]],
  C: [[[0.85, 0.15], [0.45, 0], [0.05, 0.25], [0.05, 0.75], [0.45, 1], [0.85, 0.85]]],
  E: [[[0.85, 0], [0, 0], [0, 1], [0.85, 1]], [[0, 0.5], [0.65, 0.5]]],
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const bokehColors = ["#e04a8a", "#8a5ad8", "#4ac8c0", "#e8c86a"];

  function drawNeonPath(pts, color, width, alpha = 1) {
    if (pts.length < 2) return;
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    // Outer halo
    ctx.globalAlpha = 0.25 * alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width * 3;
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.stroke();
    // Colored body
    ctx.globalAlpha = 0.85 * alpha;
    ctx.lineWidth = width;
    ctx.stroke();
    // White core
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(1.5, width * 0.35);
    ctx.stroke();
    ctx.restore();
  }

  return {
    render(seconds, { wordProgress, trailDim }) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Studio night background + glass frame
      const bg = ctx.createLinearGradient(0, 0, 0, canvas.height);
      bg.addColorStop(0, "#0e121c");
      bg.addColorStop(0.7, "#141a2b");
      bg.addColorStop(1, "#090b12");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Hexagonal city bokeh
      for (let i = 0; i < 22; i++) {
        const bx = seeded(i + 1) * canvas.width;
        const by = 45 + seeded(i + 40) * 230;
        const br = 8 + seeded(i + 90) * 16;
        ctx.fillStyle = bokehColors[i % bokehColors.length];
        ctx.globalAlpha = 0.16 + 0.08 * Math.sin(seconds * 1.5 + i);
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Balcony railing & window mullions
      ctx.strokeStyle = "#1a2030";
      ctx.lineWidth = 4;
      for (let x = 160; x < 960; x += 200) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 340); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(960, 260); ctx.stroke();

      // Blurry dancer silhouette
      const dx = 480 + Math.sin(seconds * 1.6) * 110;
      const dy = 290;
      ctx.save();
      ctx.fillStyle = "rgba(74, 84, 144, 0.5)";
      ctx.beginPath();
      ctx.ellipse(dx, dy - 65, 16, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(dx - 16, dy - 42);
      ctx.lineTo(dx + 16, dy - 42);
      ctx.lineTo(dx + 38, dy + 68);
      ctx.lineTo(dx - 38, dy + 68);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Sweeping LED light trails (pink & turquoise)
      const trailAlpha = 1 - trailDim * 0.55;
      const pinkPts = [];
      const cyanPts = [];
      for (let s = 0; s <= 32; s++) {
        const st = Math.max(0, seconds - (32 - s) * 0.032);
        const px = 480 + Math.sin(st * 1.6) * 110 + Math.cos(st * 4.4) * 95;
        const py = 240 + Math.sin(st * 3.1) * 75;
        pinkPts.push([px, py]);
        const cx = 480 + Math.sin(st * 1.6) * 110 - Math.cos(st * 3.8) * 85;
        const cy = 285 + Math.cos(st * 2.7) * 65;
        cyanPts.push([cx, cy]);
      }
      drawNeonPath(pinkPts, "#ff3aa0", 6, trailAlpha);
      drawNeonPath(cyanPts, "#3ae8f0", 5, trailAlpha);

      // Glowing trail heads
      const lastP = pinkPts[pinkPts.length - 1];
      const lastC = cyanPts[cyanPts.length - 1];
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(lastP[0], lastP[1], 5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(lastC[0], lastC[1], 5, 0, Math.PI * 2); ctx.fill();

      // Neon word "DANCE" drawn along polylines (2.2s - 4.2s)
      if (wordProgress > 0.01) {
        const word = "DANCE";
        const startX = 245;
        const gw = 72;
        const gh = 92;
        const gap = 28;
        word.split("").forEach((ch, idx) => {
          const lp = Math.max(0, Math.min(1, (wordProgress * word.length - idx)));
          if (lp <= 0) return;
          const color = idx < 2 ? "#3ae8f0" : idx === 2 ? "#a060ff" : "#ff3aa0";
          for (const stroke of GLYPHS[ch]) {
            const pts = stroke.map(([nx, ny]) => [startX + idx * (gw + gap) + nx * gw, 185 + ny * gh]);
            drawNeonPath(pts, color, 5.5, lp * (1 - trailDim * 0.35));
          }
        });
      }
    },
    dispose() {},
  };
}
