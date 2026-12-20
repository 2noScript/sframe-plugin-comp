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

function dab(ctx, x, y, w, h, rot, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, w, h, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".imp-canvas");
  const ctx = canvas.getContext("2d");
  const sign = root.querySelector(".imp-sign");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const q = Math.floor(s * 10); // 10fps living oil shimmer

      // 1. Pastel Impressionist Sky
      ctx.fillStyle = "#9ecae8";
      ctx.fillRect(0, 0, W, H * 0.45);
      for (let i = 0; i < 65; i++) {
        const x = seeded(i * 3 + 1) * W;
        const y = seeded(i * 3 + 2) * 200;
        const jit = (seeded(i + q * 7) - 0.5) * 4;
        dab(ctx, x + jit, y, 22, 8, 0.1, i % 2 === 0 ? "#b8ddf5" : "#eef6fc");
      }

      // 2. Cypress & Willow opposite bank
      ctx.fillStyle = "#3e703b";
      ctx.fillRect(0, 175, W, 75);
      for (let i = 0; i < 55; i++) {
        const x = 180 + seeded(i * 5 + 1) * (W - 180);
        const y = 135 + seeded(i * 5 + 2) * 100;
        const jit = (seeded(i + q * 11) - 0.5) * 3;
        dab(ctx, x, y + jit, 14, 22, 0.15, i % 3 === 0 ? "#7bb85e" : "#4e8c4a");
      }

      // 3. Sparkling Cobalt & Gold River
      ctx.fillStyle = "#3b76b8";
      ctx.fillRect(0, 235, W, 305);
      for (let i = 0; i < 90; i++) {
        const x = seeded(i * 7 + 1) * W;
        const y = 245 + seeded(i * 7 + 2) * 285;
        const drift = Math.sin(s * 2 + i) * 6;
        const col = i % 5 === 0 ? "#ffe894" : i % 3 === 0 ? "#6da6de" : "#2b5b94";
        dab(ctx, x + drift, y, 20, 4.5, 0, col);
      }

      // 4. Passing Wooden Rower Skiff (2.4s -> 5.2s)
      const rowP = clamp01((s - 2.2) / 3.0);
      if (rowP > 0 && rowP < 1) {
        const rx = 980 - rowP * 580;
        const ry = 310;
        ctx.save();
        ctx.translate(rx, ry);
        dab(ctx, 0, 0, 52, 10, -0.05, "#6b3e24");
        dab(ctx, 0, -18, 9, 14, 0.1, "#faf5e8");
        dab(ctx, 0, -32, 7, 7, 0, "#e6b89c");
        ctx.restore();
      }

      // 5. Left Café Terrace, Striped Awning & Woman in Violet Dress
      ctx.fillStyle = "#d9c2a3";
      ctx.beginPath();
      ctx.moveTo(0, 290);
      ctx.lineTo(390, 340);
      ctx.lineTo(310, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();

      // Red & white striped awning
      for (let i = 0; i < 8; i++) {
        ctx.fillStyle = i % 2 === 0 ? "#d93829" : "#faf5e8";
        ctx.beginPath();
        ctx.moveTo(i * 44, 0);
        ctx.lineTo((i + 1) * 44, 0);
        ctx.lineTo((i + 1) * 48, 125);
        ctx.lineTo(i * 48, 125);
        ctx.closePath();
        ctx.fill();
      }

      // Woman in violet dress + bistro table
      dab(ctx, 215, 390, 32, 12, 0, "#faf5e8"); // Table
      dab(ctx, 160, 405, 22, 38, 0.1, "#7e4ea8"); // Violet dress
      dab(ctx, 162, 355, 11, 13, 0, "#f0c8a8"); // Head

      // 6. Wind-blown Straw Hat (1.4s -> 3.6s)
      const hatFly = smoothstep(1.4, 3.4, s);
      const hx = 162 + hatFly * 430;
      const hy = 342 - Math.sin(hatFly * Math.PI) * 115 + hatFly * 48;
      dab(ctx, hx, hy, 20, 7, hatFly * 0.4, "#f2c542");
      dab(ctx, hx, hy - 5, 10, 6, hatFly * 0.4, "#d93829");

      // 7. DOM Café Sign
      const signIn = smoothstep(3.8, 4.7, s);
      sign.style.opacity = String(signIn);
      sign.style.transform = `translateY(${(1 - signIn) * 12}px)`;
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
