const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

function drawDress(ctx, x, y, rot, color, stripe, tabsFoldP) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // Thick white paper-cut margin + drop shadow
  ctx.save();
  ctx.shadowColor = "rgba(42, 29, 19, 0.18)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath();
  ctx.moveTo(-34, -46); ctx.lineTo(34, -46); ctx.lineTo(54, 72); ctx.lineTo(-54, 72); ctx.closePath();
  ctx.lineWidth = 14;
  ctx.strokeStyle = "#fffaf0";
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.fill();
  ctx.restore();

  // Fold tabs at shoulders
  const tabW = 16 * (1 - tabsFoldP * 0.75);
  ctx.fillStyle = "#fffaf0";
  ctx.strokeStyle = "#c9ab86";
  ctx.lineWidth = 1.5;
  ctx.fillRect(-34 - tabW, -42, tabW, 14);
  ctx.strokeRect(-34 - tabW, -42, tabW, 14);
  ctx.fillRect(34, -42, tabW, 14);
  ctx.strokeRect(34, -42, tabW, 14);

  // Outfit body
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-28, -42); ctx.lineTo(28, -42); ctx.lineTo(48, 66); ctx.lineTo(-48, 66); ctx.closePath();
  ctx.fill();

  if (stripe) {
    ctx.fillStyle = stripe;
    for (let sx = -32; sx <= 24; sx += 16) {
      ctx.fillRect(sx, -42, 6, 108);
    }
  }
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const beatNum = root.querySelector(".beat-badge strong");
  if (!canvas || !beatNum) throw new Error("Missing Paper Doll elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const outfit1P = easeOutBack((t - 1.0) / 0.55);
      const outfit2P = easeOutBack((t - 3.2) / 0.55);
      beatNum.textContent = t >= 3.2 ? "3/3" : t >= 1.0 ? "2/3" : "1/3";

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f0e3cf";
      ctx.fillRect(0, 0, W, H);

      // Catalog page border
      ctx.strokeStyle = "#c9ab86";
      ctx.lineWidth = 2;
      ctx.strokeRect(20, 18, W - 40, H - 36);

      // Left waiting outfit card
      drawDress(ctx, 200, 290, -0.28, "#7fae8e", null, 0);

      // Right waiting outfit template card
      ctx.save();
      ctx.translate(760, 280);
      ctx.rotate(0.1);
      ctx.fillStyle = "#fffaf0";
      ctx.strokeStyle = "#8a6a4a";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.fillRect(-58, -74, 116, 148);
      ctx.strokeRect(-58, -74, 116, 148);
      ctx.setLineDash([]);
      ctx.fillStyle = "#8a6a4a";
      ctx.font = "800 12px 'Playfair Display', Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Nº 03", 0, 58);
      ctx.restore();

      // Center paper doll with thick white cut-out margin
      const cx = W * 0.5;
      const cy = 290;
      ctx.save();
      ctx.translate(cx, cy);

      // Card-stock trapezoid base
      ctx.fillStyle = "#c9ab86";
      ctx.beginPath();
      ctx.moveTo(-48, 175); ctx.lineTo(48, 175); ctx.lineTo(66, 195); ctx.lineTo(-66, 195); ctx.closePath();
      ctx.fill();

      // White paper cut-out silhouette
      ctx.save();
      ctx.shadowColor = "rgba(42, 29, 19, 0.18)";
      ctx.shadowBlur = 12;
      ctx.shadowOffsetX = 4;
      ctx.shadowOffsetY = 6;
      ctx.fillStyle = "#fffaf0";
      ctx.beginPath(); ctx.arc(0, -104, 42, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.roundRect(-38, -64, 76, 130, 18); ctx.fill();
      ctx.fillRect(-26, 62, 20, 112);
      ctx.fillRect(6, 62, 20, 112);
      ctx.restore();

      // Hair, face, body, shoes
      ctx.fillStyle = "#2a1d13";
      ctx.beginPath(); ctx.arc(0, -110, 34, Math.PI, Math.PI * 2); ctx.fill();
      ctx.fillRect(-34, -110, 12, 34);
      ctx.fillRect(22, -110, 12, 34);

      ctx.fillStyle = "#eac09b";
      ctx.beginPath(); ctx.arc(0, -102, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "rgba(233, 143, 122, 0.6)";
      ctx.beginPath(); ctx.arc(-14, -96, 5, 0, Math.PI * 2); ctx.arc(14, -96, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#2a1d13";
      ctx.beginPath(); ctx.arc(-9, -104, 2.5, 0, Math.PI * 2); ctx.arc(9, -104, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#b4472f";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(0, -96, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();

      ctx.fillStyle = "#e8b48f";
      ctx.fillRect(-22, -62, 44, 122);
      ctx.fillRect(-18, 60, 13, 108);
      ctx.fillRect(5, 60, 13, 108);
      ctx.fillStyle = "#2a1d13";
      ctx.beginPath(); ctx.ellipse(-12, 170, 11, 6, 0, 0, Math.PI * 2); ctx.ellipse(12, 170, 11, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Active outfit folding onto the doll on the beat
      if (t >= 1.0 && t < 3.2) {
        const dx = 200 + (cx - 200) * outfit1P;
        drawDress(ctx, dx, 290, -0.28 * (1 - outfit1P), "#dca93a", "#e9b949", clamp01((t - 1.55) / 0.35));
      } else if (t >= 3.2) {
        const dx = 760 + (cx - 760) * outfit2P;
        drawDress(ctx, dx, 290, 0.1 * (1 - outfit2P), "#ffffff", "#2f5d8c", clamp01((t - 3.75) / 0.35));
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
