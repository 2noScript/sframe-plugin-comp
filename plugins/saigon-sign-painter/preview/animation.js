const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function drawSignText(ctx, text, x, y, font, progress, drips = false) {
  if (progress <= 0.01) return;
  ctx.save();
  ctx.beginPath();
  ctx.rect(120, y - 90, 720 * progress, 180);
  ctx.clip();

  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";

  // 3-layer drop shadow
  for (const [ox, oy, color] of [[12, 12, "#5c140d"], [8, 8, "#7a1d14"], [4, 4, "#b62a1c"]]) {
    ctx.fillStyle = color;
    ctx.fillText(text, x + ox, y + oy);
  }
  // Outer cream outline + inner red outline + yellow fill
  ctx.strokeStyle = "#f4efe2";
  ctx.lineWidth = 11;
  ctx.strokeText(text, x, y);
  ctx.strokeStyle = "#e23a2a";
  ctx.lineWidth = 6;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = "#ffd23f";
  ctx.fillText(text, x, y);

  if (drips) {
    for (const [dx, len] of [[-180, 26], [-45, 34], [95, 22], [190, 30]]) {
      const dl = len * clamp01((progress - 0.5) * 2);
      if (dl <= 1) continue;
      ctx.fillStyle = "#ffd23f";
      ctx.strokeStyle = "#e23a2a";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x + dx - 3, y + 36, 6, dl, 3);
      ctx.fill();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  if (!canvas) throw new Error("Missing Saigon Sign Painter canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const p1 = easeOut((t - 0.4) / 1.1);
      const p2 = easeOut((t - 1.4) / 1.4);
      const p3 = easeOut((t - 2.8) / 1.2);

      ctx.clearRect(0, 0, W, H);
      // Earthy yellow wall + sagging power lines
      ctx.fillStyle = "#d9b77e";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#2a211a";
      ctx.lineWidth = 2;
      for (const py of [16, 28, 40]) {
        ctx.beginPath();
        ctx.moveTo(0, py);
        ctx.quadraticCurveTo(W * 0.5, py + 24, W, py + 4);
        ctx.stroke();
      }

      // Blue tin sign with triple border + corner rivets
      const sx = 86, sy = 56, sw = W - 172, sh = 358;
      ctx.save();
      ctx.shadowColor = "rgba(42, 33, 26, 0.38)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = "#2c5fa8";
      ctx.fillRect(sx, sy, sw, sh);
      ctx.restore();

      ctx.strokeStyle = "#0a1f38"; ctx.lineWidth = 8; ctx.strokeRect(sx, sy, sw, sh);
      ctx.strokeStyle = "#f4efe2"; ctx.lineWidth = 4; ctx.strokeRect(sx + 10, sy + 10, sw - 20, sh - 20);
      ctx.strokeStyle = "#e23a2a"; ctx.lineWidth = 2; ctx.strokeRect(sx + 16, sy + 16, sw - 32, sh - 32);

      for (const [rx, ry] of [[sx + 28, sy + 28], [sx + sw - 28, sy + 28], [sx + 28, sy + sh - 28], [sx + sw - 28, sy + sh - 28]]) {
        ctx.fillStyle = "#f4efe2";
        ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 2); ctx.fill();
      }

      // Top & bottom labels
      ctx.fillStyle = "#f4efe2";
      ctx.font = "800 13px 'Be Vietnam Pro', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("▲  TIỆM CÀ PHÊ · SÀI GÒN  ▲", W * 0.5, sy + 42);

      // Script line + chunky slab + tall poster line with paint drips
      ctx.save();
      ctx.translate(W * 0.5, sy + 94);
      ctx.rotate(-0.08);
      ctx.globalAlpha = p1;
      ctx.font = "700 44px 'Lobster', Georgia, serif";
      ctx.strokeStyle = "#e23a2a";
      ctx.lineWidth = 5;
      ctx.strokeText("Sài Gòn", 0, 0);
      ctx.fillStyle = "#f4efe2";
      ctx.fillText("Sài Gòn", 0, 0);
      ctx.restore();

      drawSignText(ctx, "CÀ PHÊ", W * 0.5, sy + 168, "900 54px 'Alfa Slab One', Georgia, serif", p2, false);
      drawSignText(ctx, "SỮA ĐÁ 1985", W * 0.5, sy + 258, "900 72px 'Anton', Impact, sans-serif", p3, true);

      // Green-and-cream striped awning at bottom
      const awY = 428;
      for (let i = 0; i < 16; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#1f8a4c" : "#f4efe2";
        ctx.fillRect(i * 60, awY, 60, 74);
        ctx.beginPath();
        ctx.arc(i * 60 + 30, awY + 74, 30, 0, Math.PI);
        ctx.fill();
      }
      ctx.fillStyle = "#2a211a";
      ctx.fillRect(0, H - 14, W, 14);

      // Sign-painter brush sweeping across active line
      if (t >= 0.4 && t < 4.2) {
        const activeY = t < 1.4 ? sy + 94 : t < 2.8 ? sy + 168 : sy + 258;
        const activeP = t < 1.4 ? p1 : t < 2.8 ? p2 : p3;
        const bx = 180 + activeP * 580;
        ctx.save();
        ctx.translate(bx, activeY + Math.sin(t * 14) * 5);
        ctx.rotate(0.45);
        ctx.fillStyle = "#8a5a2b";
        ctx.fillRect(-5, 16, 10, 68);
        ctx.fillStyle = "#c9ced6";
        ctx.fillRect(-6, 4, 12, 12);
        ctx.fillStyle = "#ffd23f";
        ctx.beginPath(); ctx.moveTo(-6, 4); ctx.lineTo(0, -14); ctx.lineTo(6, 4); ctx.closePath(); ctx.fill();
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
