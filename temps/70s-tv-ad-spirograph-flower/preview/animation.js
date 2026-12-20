const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawSpiroRing(ctx, cx, cy, R, r, d, color, progress, lineWidth) {
  if (progress <= 0.005) return;
  const maxTheta = Math.PI * 2 * 5 * progress;
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "round";
  ctx.beginPath();
  const steps = 260;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * maxTheta;
    const x = cx + (R - r) * Math.cos(t) + d * Math.cos(((R - r) / r) * t);
    const y = cy + (R - r) * Math.sin(t) - d * Math.sin(((R - r) / r) * t);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".tv70-canvas");
  const ctx = canvas.getContext("2d");
  const copy = root.querySelector(".tv70-copy");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const dim = smoothstep(3.2, 4.1, s);

      // 1. Orange Gingham Tablecloth
      const cell = 48;
      ctx.fillStyle = "#fcead2";
      ctx.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += cell) {
        for (let x = 0; x < W; x += cell) {
          const oddX = (x / cell) % 2 === 1;
          const oddY = (y / cell) % 2 === 1;
          if (oddX && oddY) {
            ctx.fillStyle = "#e86a28";
            ctx.fillRect(x, y, cell, cell);
          } else if (oddX || oddY) {
            ctx.fillStyle = "rgba(232, 106, 40, 0.42)";
            ctx.fillRect(x, y, cell, cell);
          }
        }
      }

      // Afternoon window shadow bars
      ctx.fillStyle = "rgba(74, 31, 13, 0.14)";
      ctx.save();
      ctx.rotate(-0.32);
      ctx.fillRect(-100, 180, 1200, 36);
      ctx.fillRect(-100, 340, 1200, 36);
      ctx.restore();

      // Dimming spotlight at end
      if (dim > 0.01) {
        ctx.fillStyle = `rgba(20, 12, 16, ${dim * 0.78})`;
        ctx.fillRect(0, 0, W, H);
      }

      // 2. Cream Drawing Sheet
      ctx.save();
      ctx.shadowColor = "rgba(30, 14, 6, 0.32)";
      ctx.shadowBlur = 22;
      ctx.fillStyle = dim > 0.5 ? "#1b141a" : "#fffdf5";
      ctx.beginPath();
      ctx.roundRect(W * 0.5 - 195, H * 0.45 - 165, 390, 330, 12);
      ctx.fill();
      ctx.restore();

      // 3. Progressive Spirograph Flower Rings
      const cx = W * 0.5;
      const cy = H * 0.45;
      const p1 = clamp01(s / 1.5);
      const p2 = clamp01((s - 0.9) / 1.5);
      const p3 = clamp01((s - 1.8) / 1.4);

      if (dim > 0.2) {
        ctx.save();
        ctx.shadowColor = "rgba(255, 216, 61, 0.65)";
        ctx.shadowBlur = 14 * dim;
      }
      drawSpiroRing(ctx, cx, cy, 120, 48, 62, "#d93829", p1, 3.0);
      drawSpiroRing(ctx, cx, cy, 95, 38, 48, "#e8921e", p2, 2.6);
      drawSpiroRing(ctx, cx, cy, 68, 27, 36, "#2e8b57", p3, 2.4);
      if (dim > 0.2) ctx.restore();

      // Rotating plastic gear while drawing
      if (s < 3.4) {
        const gAng = s * 2.6;
        const gx = cx + Math.cos(gAng) * 58;
        const gy = cy + Math.sin(gAng) * 58;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(-gAng * 2.5);
        ctx.strokeStyle = "rgba(46, 95, 168, 0.65)";
        ctx.fillStyle = "rgba(180, 222, 255, 0.35)";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 4. Sparkles when flower glows
      if (dim > 0.2) {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2 + s * 0.5;
          const sx = cx + Math.cos(a) * 145;
          const sy = cy + Math.sin(a) * 125;
          const sz = (6 + 5 * Math.sin(s * 6 + i)) * dim;
          ctx.fillStyle = "#ffd83d";
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(1, sz * 0.45), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. DOM Chubby Bubble Title & Slogan
      const copyIn = smoothstep(3.8, 4.7, s);
      copy.style.opacity = String(copyIn);
      copy.style.transform = `translateY(${(1 - copyIn) * 16}px) scale(${0.92 + copyIn * 0.08})`;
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
