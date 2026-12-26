const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".fil-canvas");
  const ctx = canvas.getContext("2d");
  const ribbon = root.querySelector(".fil-ribbon");
  const scroll = root.querySelector(".fil-scroll");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Terracotta brick wall
      ctx.fillStyle = "#7c3e2d";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#5c2b1e";
      ctx.lineWidth = 2;
      for (let row = 0; row < 12; row++) {
        const y = row * 48;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        const off = (row % 2) * 44;
        for (let x = off; x < W; x += 88) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + 48);
          ctx.stroke();
        }
      }

      // 2. Glossy black Fileteado signboard
      const sx = 130;
      const sy = 52;
      const sw = W - 260;
      const sh = H - 104;
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 24;
      ctx.fillStyle = "#0e0f14";
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, 22);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = "#f2c542";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(sx + 12, sy + 12, sw - 24, sh - 24, 16);
      ctx.stroke();

      // 3. Symmetrical curling gold acanthus vines (0.2s -> 2.0s)
      const vineP = smoothstep(0.2, 2.0, s);
      if (vineP > 0.02) {
        ctx.save();
        ctx.strokeStyle = "#f2c542";
        ctx.lineWidth = 4;
        ctx.lineCap = "round";
        for (const side of [-1, 1]) {
          ctx.save();
          ctx.translate(W * 0.5, H * 0.5);
          ctx.scale(side, 1);
          ctx.beginPath();
          ctx.moveTo(95, 0);
          ctx.bezierCurveTo(160, -85 * vineP, 240 * vineP, -75, 255 * vineP, -18);
          ctx.bezierCurveTo(265 * vineP, 45, 195 * vineP, 85, 130 * vineP, 36);
          ctx.stroke();

          // Curl accent
          if (vineP > 0.45) {
            ctx.beginPath();
            ctx.arc(215, -24, 18 * ((vineP - 0.45) / 0.55), 0, Math.PI * 1.5);
            ctx.stroke();
          }
          ctx.restore();
        }
        ctx.restore();
      }

      // 4. Central Laurel Wreath & Golden Pastry (1.8s -> 3.2s)
      const emblemIn = smoothstep(1.8, 3.1, s);
      if (emblemIn > 0.02) {
        ctx.save();
        ctx.globalAlpha = emblemIn;
        ctx.translate(W * 0.5, H * 0.5);
        ctx.scale(0.8 + emblemIn * 0.2, 0.8 + emblemIn * 0.2);

        // Laurel leaves
        ctx.strokeStyle = "#56a84c";
        ctx.lineWidth = 3;
        for (const side of [-1, 1]) {
          for (let i = 0; i < 6; i++) {
            const a = -0.9 + i * 0.35;
            ctx.save();
            ctx.scale(side, 1);
            ctx.rotate(a);
            ctx.fillStyle = i % 2 === 0 ? "#56a84c" : "#8cd45e";
            ctx.beginPath();
            ctx.ellipse(68, 0, 12, 6, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // Golden croissant / pastry
        ctx.fillStyle = "#e8922e";
        ctx.strokeStyle = "#f2c542";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(0, 4, 42, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 5. Diagonal gloss sheen sweep (4.2s -> 5.4s)
      const gloss = clamp01((s - 4.2) / 1.1);
      if (gloss > 0 && gloss < 1) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(sx, sy, sw, sh, 22);
        ctx.clip();
        const gx = sx - 160 + gloss * (sw + 320);
        const grad = ctx.createLinearGradient(gx - 50, 0, gx + 50, H);
        grad.addColorStop(0, "rgba(255,255,255,0)");
        grad.addColorStop(0.5, "rgba(255,255,255,0.28)");
        grad.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(sx, sy, sw, sh);
        ctx.restore();
      }

      // 6. DOM Ribbon & Scroll
      const ribIn = smoothstep(1.9, 2.8, s);
      ribbon.style.opacity = String(ribIn);
      ribbon.style.transform = `translate(-50%, 0) scale(${0.9 + ribIn * 0.1})`;

      const scrIn = smoothstep(3.1, 4.0, s);
      scroll.style.opacity = String(scrIn);
      scroll.style.transform = `translate(-50%, ${(1 - scrIn) * 10}px)`;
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
