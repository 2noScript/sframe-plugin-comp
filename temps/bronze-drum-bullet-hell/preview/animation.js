const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

function createDrumBase(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  const cx = w * 0.5;
  const cy = h * 0.53;
  const g = ctx.createRadialGradient(cx, cy, 20, cx, cy, w * 0.58);
  g.addColorStop(0, "#4f9480");
  g.addColorStop(0.45, "#2f6b5c");
  g.addColorStop(1, "#10302a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  // Verdigris patina blotches
  for (let i = 0; i < 320; i++) {
    const x = hash(i * 11) * w;
    const y = hash(i * 17) * h;
    const r = 4 + hash(i * 23) * 20;
    ctx.fillStyle = i % 2 === 0 ? "rgba(120, 200, 170, 0.06)" : "rgba(10, 40, 30, 0.09)";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wear highlight + dark vignette
  const glow = ctx.createRadialGradient(cx - 110, cy - 90, 10, cx - 110, cy - 90, 280);
  glow.addColorStop(0, "rgba(255, 235, 190, 0.16)");
  glow.addColorStop(1, "rgba(255, 235, 190, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  const vig = ctx.createRadialGradient(cx, cy, h * 0.32, cx, cy, w * 0.62);
  vig.addColorStop(0, "rgba(4, 14, 12, 0)");
  vig.addColorStop(1, "rgba(4, 14, 12, 0.78)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, w, h);
  return c;
}

function drawReliefRing(ctx, cx, cy, rot, drawFn) {
  for (const [ox, oy, color] of [[0, 2, "#1d4a3f"], [0, 0, "#d8b067"]]) {
    ctx.save();
    ctx.translate(cx + ox, cy + oy);
    ctx.rotate(rot);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    drawFn(ctx);
    ctx.restore();
  }
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const scoreVal = root.querySelector(".score-val");
  const streakVal = root.querySelector(".streak-val");
  const milestone = root.querySelector(".milestone-banner");
  const progressFill = root.querySelector(".progress-fill");
  if (!canvas || !scoreVal || !milestone || !progressFill) throw new Error("Missing Bronze Drum elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cx = W * 0.5;
  const cy = H * 0.53;
  const base = createDrumBase(W, H);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const freezeT = 3.8;
      const starT = 4.35;
      const isFrozen = t >= freezeT;
      const activeT = isFrozen ? freezeT : t;

      const score = Math.floor(42000 + Math.min(freezeT, t) * 1610);
      scoreVal.textContent = String(score).padStart(6, "0").replace(/(\d{3})(\d{3})/, "$1 $2");
      streakVal.textContent = `×${21 + Math.min(6, Math.floor(t * 1.7))}`;
      progressFill.style.width = `${clamp01(t / 6) * 100}%`;

      const mileP = easeOutBack((t - 4.3) / 0.4);
      milestone.style.opacity = String(clamp01((t - 4.3) / 0.25));
      milestone.style.transform = `translate(-50%, -50%) scale(${0.7 + 0.3 * mileP})`;

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(base, 0, 0);

      // Boundary circles
      drawReliefRing(ctx, cx, cy, 0, (c) => {
        c.lineWidth = 2.5;
        for (const r of [68, 120, 195, 240, 295]) {
          c.beginPath();
          c.arc(0, 0, r, 0, Math.PI * 2);
          c.stroke();
        }
      });

      // Dotted circle ring
      drawReliefRing(ctx, cx, cy, activeT * 0.35, (c) => {
        c.lineWidth = 2;
        for (let i = 0; i < 24; i++) {
          const a = (i / 24) * Math.PI * 2;
          c.beginPath();
          c.arc(Math.cos(a) * 94, Math.sin(a) * 94, 7, 0, Math.PI * 2);
          c.stroke();
          c.beginPath();
          c.arc(Math.cos(a) * 94, Math.sin(a) * 94, 2, 0, Math.PI * 2);
          c.fill();
        }
      });

      // Flying heron birds band (rotating counter-clockwise)
      drawReliefRing(ctx, cx, cy, -activeT * 0.28, (c) => {
        c.lineWidth = 2.4;
        for (let i = 0; i < 10; i++) {
          c.save();
          c.rotate((i / 10) * Math.PI * 2);
          c.beginPath();
          c.moveTo(138, -10);
          c.lineTo(166, 0);
          c.lineTo(148, 12);
          c.moveTo(154, -2);
          c.lineTo(178, -14);
          c.stroke();
          c.restore();
        }
      });

      // Sawtooth outer ring
      drawReliefRing(ctx, cx, cy, activeT * 0.18, (c) => {
        c.lineWidth = 2.2;
        c.beginPath();
        const teeth = 48;
        for (let i = 0; i <= teeth; i++) {
          const a = (i / teeth) * Math.PI * 2;
          const r = i % 2 === 0 ? 202 : 232;
          if (i === 0) c.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        c.stroke();
      });

      // Bullet-hell spiral arms
      const pull = t >= freezeT ? easeOut((t - freezeT) / 0.55) : 0;
      if (pull < 1) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const arms = 12;
        const perArm = 9;
        for (let a = 0; a < arms; a++) {
          for (let j = 0; j < perArm; j++) {
            const p = ((activeT * 0.42 + j / perArm) % 1);
            const dist = (38 + p * 265) * (1 - pull * 0.95);
            const ang = (a / arms) * Math.PI * 2 + activeT * 0.9 + p * 2.1;
            const bx = cx + Math.cos(ang) * dist;
            const by = cy + Math.sin(ang) * dist;

            const bg = ctx.createRadialGradient(bx, by, 1, bx, by, 13);
            bg.addColorStop(0, "#fff0c8");
            bg.addColorStop(0.45, "rgba(255, 150, 42, 0.85)");
            bg.addColorStop(1, "rgba(255, 150, 42, 0)");
            ctx.fillStyle = bg;
            ctx.beginPath();
            ctx.arc(bx, by, 13 * (1 - pull * 0.5), 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // Player ship slipping through safe gap
      const shipX = cx + 128 + Math.sin(activeT * 2.4) * 32;
      const shipY = cy + 92 + Math.cos(activeT * 1.9) * 18;
      ctx.save();
      ctx.translate(shipX, shipY);
      ctx.strokeStyle = "rgba(200, 255, 235, 0.55)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.arc(0, 0, 24, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "#f4fff9";
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(11, 11);
      ctx.lineTo(-11, 11);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#e5492b";
      ctx.beginPath();
      ctx.arc(0, 3, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Signature 14-point bronze star burst
      if (t >= starT) {
        const sp = easeOutBack((t - starT) / 0.45);
        const shock = easeOut((t - starT) / 0.8);
        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = `rgba(255, 246, 220, ${(1 - shock) * 0.7})`;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 40 + shock * 220, 0, Math.PI * 2);
        ctx.stroke();

        ctx.scale(sp, sp);
        ctx.fillStyle = "#f2b552";
        ctx.strokeStyle = "#7a4210";
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let i = 0; i < 28; i++) {
          const a = (i / 28) * Math.PI * 2 - Math.PI / 2;
          const r = i % 2 === 0 ? 74 : 30;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#fff6dc";
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.fill();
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
