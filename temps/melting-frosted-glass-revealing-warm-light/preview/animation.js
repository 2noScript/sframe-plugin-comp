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

function drawFrostFern(ctx, x, y, angle, len, growth) {
  if (growth <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  const L = len * growth;
  ctx.strokeStyle = "rgba(225, 244, 255, 0.78)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(L, 0);
  ctx.stroke();

  const branches = 7;
  for (let i = 1; i <= branches; i++) {
    const bx = (i / (branches + 1)) * L;
    const bl = (1 - i / (branches + 2)) * 28 * growth;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + bl * 0.5, -bl);
    ctx.moveTo(bx, 0);
    ctx.lineTo(bx + bl * 0.5, bl);
    ctx.stroke();
  }
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".frost-canvas");
  const ctx = canvas.getContext("2d");
  const copy = root.querySelector(".frost-copy");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const crystalGrowth = smoothstep(0.0, 1.4, s);
      const melt = smoothstep(1.3, 4.3, s);
      const meltR = melt * 235;

      // 1. Cold Frosted Windowpane Background
      const coldBg = ctx.createLinearGradient(0, 0, 0, H);
      coldBg.addColorStop(0, "#0b172a");
      coldBg.addColorStop(1, "#183254");
      ctx.fillStyle = coldBg;
      ctx.fillRect(0, 0, W, H);

      // 2. Warm Café Interior revealed inside melted aperture
      if (meltR > 2) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.48, meltR, 0, Math.PI * 2);
        ctx.clip();

        // Warm amber interior
        const warmBg = ctx.createRadialGradient(W * 0.5, H * 0.44, 20, W * 0.5, H * 0.48, 280);
        warmBg.addColorStop(0, "#6e3818");
        warmBg.addColorStop(0.55, "#3b1c0d");
        warmBg.addColorStop(1, "#1e0d06");
        ctx.fillStyle = warmBg;
        ctx.fillRect(0, 0, W, H);

        // Soft glowing bokeh lights
        for (let i = 0; i < 14; i++) {
          const bx = W * 0.25 + seeded(i * 3 + 1) * W * 0.5;
          const by = H * 0.14 + seeded(i * 3 + 2) * H * 0.42;
          const br = 12 + seeded(i * 3 + 3) * 26;
          const pulse = 0.35 + 0.25 * Math.sin(s * 2.2 + i);
          const bGrad = ctx.createRadialGradient(bx, by, 1, bx, by, br);
          bGrad.addColorStop(0, `rgba(255, 224, 138, ${pulse})`);
          bGrad.addColorStop(1, "rgba(255, 179, 71, 0)");
          ctx.fillStyle = bGrad;
          ctx.beginPath();
          ctx.arc(bx, by, br, 0, Math.PI * 2);
          ctx.fill();
        }

        // Wooden café table
        ctx.fillStyle = "#4a2715";
        ctx.fillRect(0, 355, W, 185);
        ctx.fillStyle = "#6e3c20";
        ctx.fillRect(0, 355, W, 8);

        // Steaming Coffee Cup
        const cx = W * 0.5;
        const cy = 330;
        ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
        ctx.beginPath();
        ctx.ellipse(cx, cy + 36, 56, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Saucer
        ctx.fillStyle = "#e8dfd2";
        ctx.beginPath();
        ctx.ellipse(cx, cy + 30, 52, 11, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cup handle
        ctx.strokeStyle = "#faf5ed";
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(cx + 38, cy + 2, 14, -Math.PI / 2, Math.PI / 2);
        ctx.stroke();

        // Cup body
        const cupGrad = ctx.createLinearGradient(cx - 38, 0, cx + 38, 0);
        cupGrad.addColorStop(0, "#d9cfc2");
        cupGrad.addColorStop(0.4, "#faf5ed");
        cupGrad.addColorStop(1, "#cfc3b4");
        ctx.fillStyle = cupGrad;
        ctx.beginPath();
        ctx.moveTo(cx - 38, cy - 22);
        ctx.lineTo(cx + 38, cy - 22);
        ctx.quadraticCurveTo(cx + 34, cy + 28, cx, cy + 28);
        ctx.quadraticCurveTo(cx - 34, cy + 28, cx - 38, cy - 22);
        ctx.fill();

        // Coffee surface
        ctx.fillStyle = "#3a1b0c";
        ctx.beginPath();
        ctx.ellipse(cx, cy - 22, 36, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Rising curling steam
        for (let st = 0; st < 3; st++) {
          ctx.strokeStyle = "rgba(255, 245, 228, 0.36)";
          ctx.lineWidth = 4;
          ctx.lineCap = "round";
          ctx.beginPath();
          for (let y = 0; y <= 75; y += 5) {
            const sx = cx - 16 + st * 16 + Math.sin(y * 0.08 - s * 3.5 + st) * 9;
            const sy = cy - 32 - y;
            if (y === 0) ctx.moveTo(sx, sy);
            else ctx.lineTo(sx, sy);
          }
          ctx.stroke();
        }

        ctx.restore();

        // Wet glistening melt rim
        ctx.save();
        ctx.strokeStyle = "rgba(216, 238, 255, 0.65)";
        ctx.lineWidth = 5;
        ctx.shadowColor = "rgba(255, 190, 95, 0.5)";
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.arc(W * 0.5, H * 0.48, meltR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // 3. Dendritic Frost Crystals around perimeter (clipped outside melt circle)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, W, H);
      if (meltR > 2) {
        ctx.arc(W * 0.5, H * 0.48, meltR, 0, Math.PI * 2, true);
      }
      ctx.clip();

      for (let i = 0; i < 18; i++) {
        const edge = i % 4;
        let fx = 0;
        let fy = 0;
        let fang = 0;
        if (edge === 0) {
          fx = seeded(i * 4 + 1) * W;
          fy = 0;
          fang = Math.PI * 0.5 + (seeded(i * 4 + 2) - 0.5) * 0.7;
        } else if (edge === 1) {
          fx = W;
          fy = seeded(i * 4 + 1) * H;
          fang = Math.PI + (seeded(i * 4 + 2) - 0.5) * 0.7;
        } else if (edge === 2) {
          fx = seeded(i * 4 + 1) * W;
          fy = H;
          fang = -Math.PI * 0.5 + (seeded(i * 4 + 2) - 0.5) * 0.7;
        } else {
          fx = 0;
          fy = seeded(i * 4 + 1) * H;
          fang = (seeded(i * 4 + 2) - 0.5) * 0.7;
        }
        drawFrostFern(ctx, fx, fy, fang, 140 + seeded(i * 4 + 3) * 90, crystalGrowth);
      }
      ctx.restore();

      // 4. Sliding water droplets along wet rim
      if (melt > 0.2) {
        for (let d = 0; d < 6; d++) {
          const ang = 0.4 + (d / 6) * (Math.PI - 0.8);
          const dx = W * 0.5 + Math.cos(ang) * meltR;
          const dy = H * 0.48 + Math.sin(ang) * meltR + ((s * 22 + d * 17) % 34);
          ctx.fillStyle = "rgba(220, 242, 255, 0.82)";
          ctx.beginPath();
          ctx.arc(dx, dy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. DOM Invitation Copy
      const copyIn = smoothstep(3.8, 4.7, s);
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
