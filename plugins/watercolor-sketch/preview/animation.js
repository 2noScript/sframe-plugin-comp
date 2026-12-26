const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-wash]");
  const ctx = canvas?.getContext("2d");
  const inkPaths = Array.from(root.querySelectorAll("[data-ink] path"));
  const card = root.querySelector("[data-card]");

  for (const p of inkPaths) {
    p.style.strokeDasharray = "100";
    p.style.strokeDashoffset = "100";
  }

  // Pre-bake cold-press paper grain
  let grainCanvas = null;
  if (canvas) {
    grainCanvas = document.createElement("canvas");
    grainCanvas.width = canvas.width;
    grainCanvas.height = canvas.height;
    const gctx = grainCanvas.getContext("2d");
    gctx.fillStyle = "#f8f3e8";
    gctx.fillRect(0, 0, 960, 540);
    for (let i = 0; i < 3200; i++) {
      const x = hash(i * 1.7) * 960;
      const y = hash(i * 3.9) * 540;
      gctx.fillStyle = i % 2 === 0 ? "rgba(130,110,85,0.06)" : "rgba(255,255,255,0.12)";
      gctx.fillRect(x, y, 2, 2);
    }
  }

  function bleedBlob(x, y, r, color, edgeColor, p) {
    if (p <= 0 || !ctx) return;
    const rad = r * easeInOut(p);
    ctx.save();
    ctx.globalAlpha = 0.55 * clamp(p * 1.2);
    const g = ctx.createRadialGradient(x, y, rad * 0.15, x, y, rad);
    g.addColorStop(0, color);
    g.addColorStop(0.82, color);
    g.addColorStop(0.95, edgeColor);
    g.addColorStop(1, "rgba(248,243,232,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // 0.0 - 1.6s: ink sketch draws in sequentially
      inkPaths.forEach((p, i) => {
        const start = i * 0.11;
        const prog = easeInOut(clamp((t - start) / 0.65));
        p.style.strokeDashoffset = String((1 - prog) * 100);
      });

      if (ctx && grainCanvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(grainCanvas, 0, 0);

        // 1.3 - 3.8s: watercolor pigment washes bleed outward with wet-edge rims
        const skyP = clamp((t - 1.3) / 1.4);
        bleedBlob(320, 140, 260, "rgba(147, 197, 253, 0.55)", "rgba(96, 165, 250, 0.72)", skyP);
        bleedBlob(660, 150, 250, "rgba(253, 186, 116, 0.52)", "rgba(234, 88, 12, 0.65)", skyP);

        const wallP = clamp((t - 1.8) / 1.3);
        bleedBlob(480, 265, 210, "rgba(253, 230, 185, 0.75)", "rgba(217, 155, 92, 0.85)", wallP);
        bleedBlob(480, 160, 180, "rgba(224, 122, 95, 0.68)", "rgba(181, 72, 50, 0.85)", wallP);

        const gardenP = clamp((t - 2.3) / 1.3);
        bleedBlob(175, 290, 130, "rgba(107, 144, 128, 0.68)", "rgba(58, 90, 64, 0.85)", gardenP);
        bleedBlob(780, 300, 130, "rgba(107, 144, 128, 0.68)", "rgba(58, 90, 64, 0.85)", gardenP);
        bleedBlob(480, 440, 360, "rgba(164, 195, 178, 0.55)", "rgba(107, 144, 128, 0.72)", gardenP);

        // 3.6 - 6.0s: setting sun & warm lit arched windows
        const sunP = clamp((t - 3.4) / 1.4);
        if (sunP > 0) {
          const sunY = 120 + sunP * 65;
          bleedBlob(760, sunY, 55, "rgba(251, 146, 60, 0.85)", "rgba(220, 38, 38, 0.9)", sunP);
          // Warm window glow
          bleedBlob(344, 268, 34, "rgba(254, 240, 138, 0.85)", "rgba(245, 158, 11, 0.85)", sunP);
          bleedBlob(616, 268, 34, "rgba(254, 240, 138, 0.85)", "rgba(245, 158, 11, 0.85)", sunP);
        }
      }

      if (card) {
        const cp = easeInOut(clamp((t - 4.0) / 0.55));
        card.style.opacity = String(cp);
        card.style.transform = `translateY(${(1 - cp) * 14}px)`;
      }
    },
    dispose() {
      if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
      grainCanvas = null;
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
