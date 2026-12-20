const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function seeded(i) {
  const s = Math.sin(i * 91.7 + 157.3) * 43758.5453;
  return s - Math.floor(s);
}

function drawHalftoneGrid(ctx, x, y, w, h, step, radius, angle, color, alpha) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;
  const diag = Math.hypot(w, h) * 0.6;
  for (let gx = -diag; gx <= diag; gx += step) {
    for (let gy = -diag; gy <= diag; gy += step) {
      ctx.beginPath();
      ctx.arc(gx, gy, radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawNote(ctx, x, y, scale, color, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(-6, 8, 7, 5, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(-1, -14, 3, 22);
  ctx.beginPath();
  ctx.moveTo(2, -14);
  ctx.quadraticCurveTo(13, -10, 10, -1);
  ctx.quadraticCurveTo(8, -7, 2, -8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".riso-canvas");
  const ctx = canvas.getContext("2d");
  const copy = root.querySelector(".riso-copy");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Cream paper base
      ctx.fillStyle = "#f2ede0";
      ctx.fillRect(0, 0, W, H);

      // Paper grain flecks
      ctx.fillStyle = "#d9d0be";
      for (let i = 0; i < 180; i++) {
        const px = seeded(i * 3 + 1) * W;
        const py = seeded(i * 3 + 2) * H;
        ctx.fillRect(px, py, 2, 1.5);
      }

      // 2. Halftone background bands (Yellow & Blue)
      drawHalftoneGrid(ctx, 0, 0, W, 86, 12, 2.4, 0.28, "#f2e030", 0.55);
      drawHalftoneGrid(ctx, 410, 410, 550, 130, 11, 2.5, -0.25, "#2a7aa8", 0.35);

      // Registration crop marks
      ctx.strokeStyle = "#163b54";
      ctx.lineWidth = 1.5;
      for (const [mx, my] of [
        [24, 24],
        [W - 24, 24],
        [24, H - 24],
        [W - 24, H - 24],
      ]) {
        ctx.beginPath();
        ctx.moveTo(mx - 8, my);
        ctx.lineTo(mx + 8, my);
        ctx.moveTo(mx, my - 8);
        ctx.lineTo(mx, my + 8);
        ctx.stroke();
      }

      // Camera pull-back & right-shift choreography
      const settle = smoothstep(3.8, 5.2, s);
      const stageX = 480 + settle * 185;
      const stageY = 278;
      const stageScale = 1.08 - settle * 0.14;

      ctx.save();
      ctx.translate(stageX, stageY);
      ctx.scale(stageScale, stageScale);

      // 3. Record sleeve ("A") behind turntable on left
      const sleeveSlide = easeOutCubic(clamp01(s / 1.1));
      ctx.save();
      ctx.translate(-220, -10);
      // Misregistered blue layer
      ctx.fillStyle = "#2a7aa8";
      ctx.fillRect(-74, -84, 148, 168);
      // Main orange sleeve
      ctx.fillStyle = "#e8603a";
      ctx.fillRect(-70, -80, 148, 168);
      // Yellow stripe + bold "A"
      ctx.fillStyle = "#f2e030";
      ctx.fillRect(-70, 32, 148, 28);
      ctx.fillStyle = "#f2ede0";
      ctx.font = "900 92px Arial Black, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("A", 4, 18);
      ctx.restore();

      // 4. Twin Speakers pulsing to beat
      const beat = s > 2.2 ? Math.sin(s * 14) * 0.045 : 0;
      for (const [sx, sy] of [
        [185, -96],
        [185, 86],
      ]) {
        ctx.save();
        ctx.translate(sx, sy);
        ctx.scale(1 + beat, 1 + beat);
        // Misregistered blue offset
        ctx.fillStyle = "#2a7aa8";
        ctx.fillRect(-52, -62, 108, 128);
        // Main dark overprint cabinet
        ctx.fillStyle = "#163b54";
        ctx.fillRect(-56, -66, 108, 128);
        // Cone
        ctx.fillStyle = "#f2e030";
        ctx.beginPath();
        ctx.arc(-2, 4, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e8603a";
        ctx.beginPath();
        ctx.arc(-2, 4, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Turntable Plinth (misregistered blue outline + orange body)
      ctx.fillStyle = "#2a7aa8";
      ctx.beginPath();
      ctx.roundRect(-142, -138, 284, 276, 14);
      ctx.fill();

      ctx.fillStyle = "#e8603a";
      ctx.beginPath();
      ctx.roundRect(-148, -144, 284, 276, 14);
      ctx.fill();

      // Halftone texture on plinth
      drawHalftoneGrid(ctx, -140, -136, 268, 260, 14, 2.2, 0.5, "#163b54", 0.16);

      // Platter rim
      ctx.fillStyle = "#f2ede0";
      ctx.beginPath();
      ctx.arc(-14, -4, 114, 0, Math.PI * 2);
      ctx.fill();

      // 6. Sliding & spinning Vinyl Record
      const vinylIn = easeOutCubic(clamp01(s / 1.35));
      const vx = -14 - (1 - vinylIn) * 195;
      const vy = -4;
      const spinAngle = s > 1.4 ? (s - 1.4) * 2.1 : 0;

      ctx.save();
      ctx.translate(vx, vy);
      ctx.rotate(spinAngle);

      // Overprint dark vinyl disc
      ctx.fillStyle = "#163b54";
      ctx.beginPath();
      ctx.arc(0, 0, 106, 0, Math.PI * 2);
      ctx.fill();

      // Concentric grooves
      ctx.strokeStyle = "#2a7aa8";
      ctx.lineWidth = 1.4;
      for (const r of [88, 74, 60, 48]) {
        ctx.beginPath();
        ctx.arc(0, 0, r, 0.3, Math.PI * 1.4);
        ctx.stroke();
      }

      // Yellow center label
      ctx.fillStyle = "#f2e030";
      ctx.beginPath();
      ctx.arc(0, 0, 34, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e8603a";
      ctx.beginPath();
      ctx.arc(0, 0, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f2ede0";
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 7. Tonearm swings onto groove (1.3s -> 2.1s)
      const armDrop = smoothstep(1.3, 2.1, s);
      ctx.save();
      ctx.translate(98, -104);
      ctx.rotate(0.18 + armDrop * 0.42);
      ctx.fillStyle = "#f2ede0";
      ctx.strokeStyle = "#163b54";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#163b54";
      ctx.fillRect(-4, 12, 8, 126);
      ctx.fillStyle = "#f2e030";
      ctx.fillRect(-8, 130, 16, 20);
      ctx.restore();

      // 8. Floating music notes when playing
      if (s > 2.0) {
        for (let i = 0; i < 4; i++) {
          const cycle = ((s - 2.0 + i * 0.65) % 2.4) / 2.4;
          const nx = 18 + Math.sin(cycle * 6 + i) * 26;
          const ny = 10 - cycle * 135;
          const na = Math.sin(cycle * Math.PI);
          const col = i % 2 === 0 ? "#f2e030" : "#e8603a";
          drawNote(ctx, nx, ny, 0.9 + (i % 2) * 0.25, col, na);
        }
      }

      ctx.restore();

      // 9. DOM Poster Copy reveal on left (3.8s -> 5.0s)
      const copyIn = smoothstep(3.8, 4.9, s);
      copy.style.opacity = String(copyIn);
      copy.style.transform = `translateY(${(1 - copyIn) * 16}px)`;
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
