const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

function createScene(root, { ticksPerSecond }) {
  const halftone = root.querySelector("[data-halftone]");
  const hctx = halftone?.getContext("2d");
  const p1 = root.querySelector("[data-panel-1]");
  const p2 = root.querySelector("[data-panel-2]");
  const p3 = root.querySelector("[data-panel-3]");
  const sunburst = root.querySelector("[data-sunburst]");
  const svg = root.querySelector(".comp-template-scene");

  // Pre-draw crisp comic halftone dot screen once
  if (hctx && halftone) {
    hctx.fillStyle = "#f7f4ec";
    hctx.fillRect(0, 0, halftone.width, halftone.height);
    hctx.fillStyle = "rgba(17, 17, 17, 0.14)";
    for (let y = 6; y < halftone.height; y += 10) {
      const off = ((y - 6) / 10) % 2 === 0 ? 0 : 5;
      for (let x = 6; x < halftone.width; x += 10) {
        const dist = Math.hypot(x - 480, y - 270) / 540;
        const r = 1.1 + dist * 2.1;
        hctx.beginPath();
        hctx.arc(x + off, y, r, 0, Math.PI * 2);
        hctx.fill();
      }
    }
  }

  // Build sunburst wedges once
  if (sunburst && sunburst.childElementCount === 0) {
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 20; i++) {
      const a0 = (i * Math.PI * 2) / 20;
      const a1 = a0 + Math.PI / 20;
      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute(
        "points",
        `0,0 ${(Math.cos(a0) * 650).toFixed(1)},${(Math.sin(a0) * 650).toFixed(1)} ${(Math.cos(a1) * 650).toFixed(1)},${(Math.sin(a1) * 650).toFixed(1)}`
      );
      poly.setAttribute("fill", "#111111");
      poly.setAttribute("opacity", "0.14");
      sunburst.appendChild(poly);
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      const stage = t < 1.6 ? 1 : t < 3.8 ? 2 : 3;
      if (p1) p1.setAttribute("opacity", stage === 1 ? "1" : "0");
      if (p2) p2.setAttribute("opacity", stage === 2 ? "1" : "0");
      if (p3) p3.setAttribute("opacity", stage === 3 ? "1" : "0");

      // Punch shake at 1.6s -> 2.1s
      let sx = 0;
      let sy = 0;
      if (t >= 1.6 && t < 2.1) {
        const decay = 1 - (t - 1.6) / 0.5;
        sx = Math.sin(t * 90) * 10 * decay;
        sy = Math.cos(t * 75) * 8 * decay;
      }
      if (svg) {
        svg.style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px)`;
      }

      if (sunburst && stage === 3) {
        sunburst.setAttribute("transform", `translate(480 260) rotate(${(t * 14).toFixed(1)})`);
      }
    },
    dispose() {
      if (hctx && halftone) hctx.clearRect(0, 0, halftone.width, halftone.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
