const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawPeacock(ctx, x, y, flip, p) {
  if (p <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = p;
  ctx.translate(x, y);
  ctx.scale(flip, 1);

  // Fanned tail feathers
  for (let i = -3; i <= 3; i++) {
    const a = -0.7 + i * 0.24 * p;
    ctx.save();
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? "#1e7898" : "#2e7d32";
    ctx.strokeStyle = "#1f1916";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(-48, 0, 40, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f2b82e";
    ctx.beginPath();
    ctx.arc(-68, 0, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Body & neck
  ctx.fillStyle = "#24529e";
  ctx.strokeStyle = "#1f1916";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, 12, 26, 18, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(24, -22, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Beak
  ctx.fillStyle = "#d93829";
  ctx.beginPath();
  ctx.moveTo(34, -24);
  ctx.lineTo(44, -20);
  ctx.lineTo(34, -16);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".madhu-canvas");
  const ctx = canvas.getContext("2d");
  const sign = root.querySelector(".madhu-sign");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Handmade cream paper
      ctx.fillStyle = "#faf2df";
      ctx.fillRect(0, 0, W, H);

      // 2. Geometric cobalt & marigold border (0s -> 1.2s)
      const bProg = smoothstep(0.0, 1.2, s);
      ctx.save();
      ctx.strokeStyle = "#24529e";
      ctx.lineWidth = 14;
      ctx.strokeRect(22, 22, (W - 44) * bProg, H - 44);
      ctx.strokeStyle = "#1f1916";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(32, 32, (W - 64) * bProg, H - 64);

      if (bProg > 0.3) {
        const dots = 20;
        for (let i = 0; i < dots * bProg; i++) {
          const dx = 48 + (i / (dots - 1)) * (W - 96);
          ctx.fillStyle = i % 2 === 0 ? "#f2b82e" : "#d93829";
          ctx.beginPath();
          ctx.arc(dx, 22, 4, 0, Math.PI * 2);
          ctx.arc(dx, H - 22, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      // 3. Radiant Sun & Tree of Life (1.0s -> 2.6s)
      const treeIn = smoothstep(1.0, 2.5, s);
      if (treeIn > 0.01) {
        ctx.save();
        ctx.globalAlpha = treeIn;

        // Sun at top center
        ctx.fillStyle = "#f2b82e";
        ctx.strokeStyle = "#1f1916";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(W * 0.5, 110, 36 * treeIn, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Trunk & canopy
        ctx.fillStyle = "#8c4a27";
        ctx.fillRect(W * 0.5 - 12, 250, 24, 150 * treeIn);
        ctx.strokeRect(W * 0.5 - 12, 250, 24, 150 * treeIn);

        const leaves = [
          [W * 0.5, 225, 58, "#2e7d32"],
          [W * 0.5 - 52, 255, 42, "#388e3c"],
          [W * 0.5 + 52, 255, 42, "#388e3c"],
        ];
        for (const [lx, ly, lr, col] of leaves) {
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(lx, ly, lr * treeIn, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4. Fanned-tail Peacocks (2.3s -> 3.6s)
      const peaIn = smoothstep(2.3, 3.6, s);
      drawPeacock(ctx, 225, 315, 1, peaIn);
      drawPeacock(ctx, 735, 315, -1, peaIn);

      // 5. Ceremonial Elephant carrying golden sweets (3.3s -> 4.6s)
      const eleIn = smoothstep(3.3, 4.5, s);
      if (eleIn > 0.01) {
        const ex = 760 - eleIn * 120;
        const ey = 390;
        ctx.save();
        ctx.globalAlpha = eleIn;
        ctx.translate(ex, ey);
        ctx.fillStyle = "#4b5563";
        ctx.strokeStyle = "#1f1916";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(-36, -24, 72, 46, 16);
        ctx.fill();
        ctx.stroke();

        // Tower of golden sweets on back
        ctx.fillStyle = "#f2b82e";
        for (const [sx, sy] of [
          [-10, -34],
          [10, -34],
          [0, -50],
        ]) {
          ctx.beginPath();
          ctx.arc(sx, sy, 9, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
        ctx.restore();
      }

      // 6. DOM Signboard
      const signIn = smoothstep(4.0, 4.9, s);
      sign.style.opacity = String(signIn);
      sign.style.transform = `translate(-50%, ${(1 - signIn) * 12}px)`;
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
