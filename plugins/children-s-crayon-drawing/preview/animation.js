const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const countEl = root.querySelector("[data-count]");
  const boardEl = root.querySelector("[data-board]");
  if (!canvas) throw new Error("Missing Canvas 2D");
  const ctx = canvas.getContext("2d");

  function crayonLine(x1, y1, x2, y2, color, width, boil) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    const steps = 6;
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const jx = (hash(boil * 17 + i * 3.1 + x1) - 0.5) * 4.5;
      const jy = (hash(boil * 29 + i * 7.3 + y1) - 0.5) * 4.5;
      const x = x1 + (x2 - x1) * p + jx;
      const y = y1 + (y2 - y1) * p + jy;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  function crayonHatch(x, y, w, h, color, boil) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (let i = 0; i < w + h; i += 14) {
      const x0 = x + Math.min(i, w);
      const y0 = y + Math.max(0, i - w);
      const x1 = x + Math.max(0, i - h);
      const y1 = y + Math.min(i, h);
      ctx.beginPath();
      ctx.moveTo(x0 + (hash(boil + i) - 0.5) * 3, y0);
      ctx.lineTo(x1, y1 + (hash(boil + i * 2) - 0.5) * 3);
      ctx.stroke();
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const rawT = timeTicks / ticksPerSecond;
      const boil = Math.floor(rawT * 10);

      // Seamless upward scroll from room (0) -> sky (0.5) -> deep space (1.0)
      const scrollP = easeInOut(clamp((rawT - 1.5) / 2.6));
      const worldOffset = scrollP * 760;

      // Sky color interpolation: cream room -> sky blue -> deep space indigo
      if (scrollP < 0.5) {
        ctx.fillStyle = "#fdf8ec";
      } else {
        ctx.fillStyle = scrollP > 0.8 ? "#1e1b4b" : "#bae6fd";
      }
      ctx.fillRect(0, 0, 960, 540);

      ctx.save();
      ctx.translate(0, worldOffset);

      // Room floor & crayon house (at y ~ 360)
      crayonHatch(0, 420, 960, 120, "rgba(180, 120, 70, 0.35)", boil);
      crayonLine(40, 420, 920, 420, "#78350f", 5, boil);

      // Sky clouds (at y ~ -150)
      for (const [cx, cy] of [
        [220, -120],
        [720, -180],
      ]) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(cx, cy, 38, 0, Math.PI * 2);
        ctx.arc(cx + 38, cy - 10, 44, 0, Math.PI * 2);
        ctx.arc(cx + 76, cy, 36, 0, Math.PI * 2);
        ctx.fill();
        crayonLine(cx - 35, cy + 28, cx + 108, cy + 28, "#38bdf8", 4, boil);
      }

      // Deep space stars (at y ~ -600)
      for (let i = 0; i < 20; i++) {
        const sx = hash(i * 5.1) * 900 + 30;
        const sy = -450 - hash(i * 9.7) * 280;
        ctx.fillStyle = i % 2 === 0 ? "#fde047" : "#f472b6";
        ctx.beginPath();
        ctx.arc(sx, sy, 5 + (boil % 2) * 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Crayon Rocket in center
      const rx = 480 + Math.sin(rawT * 6) * 8;
      const ry = 320 - clamp((rawT - 1.2) / 1.5) * 110 + Math.sin(rawT * 10) * 4;
      ctx.save();
      ctx.translate(rx, ry);
      // Flame
      if (rawT >= 1.2) {
        crayonHatch(-18, 45, 36, 55, "#f97316", boil);
      }
      // Body
      crayonHatch(-28, -45, 56, 90, "#ef4444", boil);
      crayonLine(-28, 45, -28, -45, "#1e1b2e", 5, boil);
      crayonLine(28, 45, 28, -45, "#1e1b2e", 5, boil);
      crayonLine(-28, 45, 28, 45, "#1e1b2e", 5, boil);
      // Nose cone
      crayonHatch(-28, -90, 56, 45, "#facc15", boil);
      crayonLine(-28, -45, 0, -95, "#1e1b2e", 5, boil);
      crayonLine(28, -45, 0, -95, "#1e1b2e", 5, boil);
      // Window
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath();
      ctx.arc(0, -10, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1e1b2e";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();

      // 3-color countdown (0 - 1.5s) -> Yellow praise star (3.2s+)
      if (countEl) {
        if (rawT < 1.5) {
          const n = rawT < 0.5 ? "3" : rawT < 1.0 ? "2" : "1";
          const cols = { 3: "#ef4444", 2: "#3b82f6", 1: "#22c55e" };
          countEl.textContent = n;
          countEl.style.color = cols[n];
          countEl.style.opacity = "1";
        } else if (rawT >= 3.3 && rawT < 4.4) {
          countEl.textContent = "★ BRAVE! ★";
          countEl.style.color = "#facc15";
          countEl.style.opacity = "1";
        } else {
          countEl.style.opacity = "0";
        }
      }

      if (boardEl) {
        boardEl.style.opacity = String(clamp((rawT - 4.2) / 0.4));
      }
    },
    dispose() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
