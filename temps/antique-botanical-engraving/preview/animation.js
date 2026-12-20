const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const washCanvas = root.querySelector("[data-wash]");
  const ctx = washCanvas?.getContext("2d");
  const inkPaths = Array.from(root.querySelectorAll("[data-ink] path, [data-ink] circle"));
  const petalsGroup = root.querySelector("[data-petals]");
  const ripplesGroup = root.querySelector("[data-ripples]");
  const driftPetal = root.querySelector("[data-drift-petal]");
  const latinEl = root.querySelector("[data-latin]");
  const serviceEl = root.querySelector("[data-service]");

  for (const p of inkPaths) {
    p.style.strokeDasharray = "100";
    p.style.strokeDashoffset = "100";
  }

  const ns = "http://www.w3.org/2000/svg";
  const petalEls = [];
  if (petalsGroup && petalsGroup.childElementCount === 0) {
    for (let i = 0; i < 18; i++) {
      const a = (i * Math.PI * 2) / 18;
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", "M0 -24 Q8 -56 0 -76 Q-8 -56 0 -24 Z");
      p.setAttribute("transform", `translate(480 185) rotate(${((a * 180) / Math.PI).toFixed(1)})`);
      p.setAttribute("pathLength", "100");
      p.style.strokeDasharray = "100";
      p.style.strokeDashoffset = "100";
      petalsGroup.appendChild(p);
      petalEls.push(p);
    }
  }

  const ripples = [];
  if (ripplesGroup && ripplesGroup.childElementCount === 0) {
    for (let i = 0; i < 4; i++) {
      const e = document.createElementNS(ns, "ellipse");
      e.setAttribute("cx", "480");
      e.setAttribute("cy", "418");
      ripplesGroup.appendChild(e);
      ripples.push(e);
    }
  }

  // Aged ivory paper texture baked once
  let paperCanvas = null;
  if (washCanvas) {
    paperCanvas = document.createElement("canvas");
    paperCanvas.width = 960;
    paperCanvas.height = 540;
    const pctx = paperCanvas.getContext("2d");
    pctx.fillStyle = "#f3ebd8";
    pctx.fillRect(0, 0, 960, 540);
    for (let i = 0; i < 2500; i++) {
      pctx.fillStyle = i % 2 === 0 ? "rgba(110,85,55,0.05)" : "rgba(255,255,255,0.09)";
      pctx.fillRect(hash(i * 2.3) * 960, hash(i * 5.1) * 540, 2, 2);
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // 0 - 2.0s: ink engraving lines draw in
      inkPaths.forEach((p, i) => {
        const prog = easeInOut(clamp((t - i * 0.14) / 0.8));
        p.style.strokeDashoffset = String((1 - prog) * 100);
      });
      petalEls.forEach((p, i) => {
        const prog = easeInOut(clamp((t - 0.5 - i * 0.04) / 0.55));
        p.style.strokeDashoffset = String((1 - prog) * 100);
      });

      // Soft translucent watercolor washes underneath
      if (ctx && paperCanvas) {
        ctx.clearRect(0, 0, 960, 540);
        ctx.drawImage(paperCanvas, 0, 0);

        const leafWash = clamp((t - 1.5) / 1.3);
        if (leafWash > 0) {
          ctx.save();
          ctx.globalAlpha = 0.42 * leafWash;
          ctx.fillStyle = "#6f8d65";
          ctx.beginPath();
          ctx.ellipse(415, 305, 58 * leafWash, 26 * leafWash, 0.45, 0, Math.PI * 2);
          ctx.ellipse(538, 272, 58 * leafWash, 26 * leafWash, -0.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        const bloomWash = clamp((t - 2.1) / 1.4);
        if (bloomWash > 0) {
          ctx.save();
          ctx.globalAlpha = 0.52 * bloomWash;
          const g = ctx.createRadialGradient(480, 185, 8, 480, 185, 80 * bloomWash);
          g.addColorStop(0, "#d97706");
          g.addColorStop(0.7, "#f59e0b");
          g.addColorStop(1, "rgba(243,235,216,0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(480, 185, 80 * bloomWash, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // Concentric water ripples from 3.4s
      const rp = clamp((t - 3.4) / 2.2);
      ripples.forEach((e, i) => {
        const ringP = clamp(rp * 1.4 - i * 0.22);
        e.setAttribute("rx", (ringP * 68).toFixed(1));
        e.setAttribute("ry", (ringP * 18).toFixed(1));
        e.setAttribute("opacity", (ringP > 0 ? (1 - ringP) * 0.65 : 0).toFixed(2));
      });

      // Drifting orange petal
      if (driftPetal) {
        const px = 280 + t * 55 + Math.sin(t * 2.1) * 28;
        const py = 110 + t * 42;
        driftPetal.setAttribute("transform", `translate(${px.toFixed(1)} ${py.toFixed(1)}) rotate(${(t * 35).toFixed(1)})`);
      }

      if (latinEl) latinEl.style.opacity = String(easeInOut(clamp((t - 2.6) / 0.5)));
      if (serviceEl) serviceEl.style.opacity = String(easeInOut(clamp((t - 3.9) / 0.5)));
    },
    dispose() {
      if (ctx && washCanvas) ctx.clearRect(0, 0, washCanvas.width, washCanvas.height);
      paperCanvas = null;
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
