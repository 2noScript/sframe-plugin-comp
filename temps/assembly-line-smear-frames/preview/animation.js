const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

function drawDashboardCol(ctx, x, y, w, h, head, val, chip, chipColor, bulge) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + w, y);
  ctx.quadraticCurveTo(x + w + bulge, y + h * 0.5, x + w, y + h);
  ctx.lineTo(x, y + h);
  ctx.quadraticCurveTo(x + bulge * 0.6, y + h * 0.5, x, y);
  ctx.closePath();
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#15171c";
  ctx.stroke();

  // Header bar
  ctx.fillStyle = "#15171c";
  ctx.fillRect(x, y, w, 30);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 11px 'JetBrains Mono', monospace";
  ctx.textAlign = "center";
  ctx.fillText(head, x + w * 0.5, y + 19);

  // Big number skewed by smear
  ctx.save();
  ctx.translate(x + w * 0.5 + bulge * 0.35, y + 86);
  ctx.transform(1, 0, -bulge * 0.008, 1, 0, 0);
  ctx.fillStyle = "#15171c";
  ctx.font = "800 44px 'Space Grotesk', system-ui, sans-serif";
  ctx.fillText(val, 0, 0);
  ctx.restore();

  // Status chip
  ctx.fillStyle = chipColor;
  ctx.beginPath();
  ctx.roundRect(x + w * 0.2, y + h - 32, w * 0.6, 22, 11);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 10px 'JetBrains Mono', monospace";
  ctx.fillText(chip, x + w * 0.5, y + h - 17);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const barFill = root.querySelector(".bar-fill");
  if (!canvas || !barFill) throw new Error("Missing Smear Line elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const smearP = clamp01((t - 1.2) / 2.2);
      const snapP = easeOutBack((t - 3.4) / 0.55);
      barFill.style.width = `${(0.25 + 0.72 * easeOut((t - 1.0) / 3.0)) * 100}%`;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f3efe6";
      ctx.fillRect(0, 0, W, H);

      // 40px paper grid
      ctx.strokeStyle = "#e2dccf";
      ctx.lineWidth = 1.5;
      for (let x = 0; x <= W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y <= H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // 3 dashboard columns bulging as smear shoots past
      const smearX = 110 + smearP * 700;
      const bulge1 = smearP > 0 && smearP < 0.5 ? Math.sin(smearP * Math.PI * 2) * 32 : 0;
      const bulge2 = smearP > 0.25 && smearP < 0.8 ? Math.sin((smearP - 0.25) * Math.PI * 2) * 34 : 0;

      drawDashboardCol(ctx, 56, 126, 250, 154, "SPEED", "50", "BOOST", "#ff5a36", bulge1);
      drawDashboardCol(ctx, 355, 126, 250, 154, "SIZE", "M", "SYNC", "#2f6bff", bulge2);
      drawDashboardCol(ctx, 654, 126, 250, 154, "OUTPUT", snapP > 0.5 ? "180" : "60", snapP > 0.5 ? "OK ✓" : "WAIT", snapP > 0.5 ? "#19c37d" : "#ffc928", 0);

      // Conveyor belt
      const beltY = 394;
      ctx.fillStyle = "#2a2d35";
      ctx.fillRect(0, beltY, W, 54);
      ctx.fillStyle = "#3a3e48";
      const stripeOffset = (t * 160) % 40;
      for (let x = -40 + stripeOffset; x < W + 40; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, beltY);
        ctx.lineTo(x + 18, beltY);
        ctx.lineTo(x + 4, beltY + 54);
        ctx.lineTo(x - 14, beltY + 54);
        ctx.closePath();
        ctx.fill();
      }
      ctx.fillStyle = "#15171c";
      ctx.fillRect(0, beltY, W, 6);
      ctx.fillRect(0, beltY + 48, W, 6);

      // Rollers
      for (let x = 96; x < W; x += 192) {
        ctx.fillStyle = "#c9c3b6";
        ctx.strokeStyle = "#15171c";
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, beltY + 27, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#15171c";
        ctx.beginPath(); ctx.arc(x, beltY + 27, 4, 0, Math.PI * 2); ctx.fill();
      }

      // Smear-frame character shooting across columns -> snapping back on belt
      ctx.save();
      if (t < 3.45 && smearP > 0) {
        const stretch = Math.sin(smearP * Math.PI) * 190;
        const sy = 212;
        const g = ctx.createLinearGradient(smearX - stretch, sy, smearX + 35, sy);
        g.addColorStop(0, "rgba(255, 201, 40, 0)");
        g.addColorStop(0.5, "rgba(255, 201, 40, 0.85)");
        g.addColorStop(1, "#ffc928");
        ctx.fillStyle = g;
        ctx.strokeStyle = "#15171c";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(smearX - stretch, sy - 26, stretch + 58, 52, 26);
        ctx.fill();
        ctx.stroke();

        // Multi-eyed smear trail
        for (let e = 0; e < 4; e++) {
          const ex = smearX - e * (stretch * 0.22);
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.ellipse(ex + 8, sy - 6, 7, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#15171c";
          ctx.beginPath(); ctx.arc(ex + 10, sy - 6, 3, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        const bx = t < 1.2 ? 120 : 778;
        const by = 356 - Math.abs(Math.sin(t * 5)) * (snapP < 1 ? 16 : 0);
        ctx.translate(bx, by);
        ctx.fillStyle = snapP > 0.5 ? "#2f6bff" : "#ffc928";
        ctx.strokeStyle = "#15171c";
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.roundRect(-34, -34, 68, 68, 16);
        ctx.fill();
        ctx.stroke();
        // Eyes + smile
        for (const ex of [-12, 12]) {
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(ex, -8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#15171c";
          ctx.beginPath(); ctx.arc(ex + 2, -8, 3, 0, Math.PI * 2); ctx.fill();
        }
        ctx.beginPath();
        ctx.arc(0, 8, 12, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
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
