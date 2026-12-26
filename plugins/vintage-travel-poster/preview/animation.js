const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const raysGroup = root.querySelector("[data-rays]");
  const sunGroup = root.querySelector("[data-sun]");
  const trainGroup = root.querySelector("[data-train]");
  const smokeGroup = root.querySelector("[data-smoke]");
  const speedLines = root.querySelector("[data-speed-lines]");
  const cloudsFront = root.querySelector("[data-clouds-front]");
  const farLayer = root.querySelector("[data-layer-far]");
  const midLayer = root.querySelector("[data-layer-mid]");
  const tag1 = root.querySelector("[data-tag-1]");
  const tag2 = root.querySelector("[data-tag-2]");
  const tag3 = root.querySelector("[data-tag-3]");
  const num1 = root.querySelector("[data-num-1]");
  const num2 = root.querySelector("[data-num-2]");
  const canvas = root.querySelector(".template-painted-layer");
  const ctx = canvas?.getContext("2d");

  const ns = "http://www.w3.org/2000/svg";

  // Build 18 sunburst rays once
  if (raysGroup && raysGroup.childElementCount === 0) {
    for (let i = 0; i < 18; i++) {
      const a0 = (i * Math.PI * 2) / 18;
      const a1 = a0 + Math.PI / 18;
      const r = 680;
      const poly = document.createElementNS(ns, "polygon");
      poly.setAttribute(
        "points",
        `0,0 ${(Math.cos(a0) * r).toFixed(1)},${(Math.sin(a0) * r).toFixed(1)} ${(Math.cos(a1) * r).toFixed(1)},${(Math.sin(a1) * r).toFixed(1)}`
      );
      poly.setAttribute("fill", "#FBF4E6");
      poly.setAttribute("opacity", "0.35");
      raysGroup.appendChild(poly);
    }
  }

  // Build smoke puffs pool
  const puffs = [];
  if (smokeGroup && smokeGroup.childElementCount === 0) {
    for (let i = 0; i < 8; i++) {
      const c = document.createElementNS(ns, "circle");
      c.setAttribute("fill", "#FBF4E6");
      c.setAttribute("stroke", "#2B1E1A");
      c.setAttribute("stroke-width", "2");
      smokeGroup.appendChild(c);
      puffs.push(c);
    }
  }

  // Pre-bake fine paper grain onto offscreen canvas once
  let grainCanvas = null;
  if (canvas) {
    grainCanvas = document.createElement("canvas");
    grainCanvas.width = canvas.width;
    grainCanvas.height = canvas.height;
    const gctx = grainCanvas.getContext("2d");
    for (let i = 0; i < 2400; i++) {
      const x = hash(i * 1.3) * 960;
      const y = hash(i * 2.9) * 540;
      gctx.fillStyle = i % 2 === 0 ? "rgba(43,30,26,0.06)" : "rgba(251,244,230,0.08)";
      gctx.fillRect(x, y, 1.5, 1.5);
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Rotating sunburst rays
      if (raysGroup) {
        raysGroup.setAttribute("transform", `translate(480 250) rotate(${(t * 3.5).toFixed(2)})`);
      }

      // Parallax layers
      const camDrift = easeInOut(clamp(t / 6.0));
      if (farLayer) farLayer.setAttribute("transform", `translate(${(-camDrift * 12).toFixed(2)} 0)`);
      if (midLayer) midLayer.setAttribute("transform", `translate(${(-camDrift * 24).toFixed(2)} 0)`);
      if (sunGroup) sunGroup.setAttribute("transform", `translate(480 ${(250 - camDrift * 16).toFixed(2)})`);

      // Train bursts onto viaduct
      const trainP = easeOut(clamp((t - 0.5) / 3.8));
      const trainX = 110 + trainP * 540;
      if (trainGroup) {
        trainGroup.setAttribute("transform", `translate(${trainX.toFixed(2)} 0)`);
      }

      // Speed lines flash around 0.7s -> 1.1s
      if (speedLines) {
        const slOpacity = t > 0.7 && t < 1.15 ? Math.sin(((t - 0.7) / 0.45) * Math.PI) : 0;
        speedLines.setAttribute("opacity", slOpacity.toFixed(2));
      }

      // Smoke puffs trailing locomotive smokestack
      for (let i = 0; i < puffs.length; i++) {
        const age = ((t * 1.4 + i * 0.22) % 1.76) / 1.76;
        const px = trainX + 31 - age * 140;
        const py = 282 - age * 72 + Math.sin(age * 6 + i) * 6;
        const pr = 7 + age * 18;
        puffs[i].setAttribute("cx", px.toFixed(1));
        puffs[i].setAttribute("cy", py.toFixed(1));
        puffs[i].setAttribute("r", pr.toFixed(1));
        puffs[i].setAttribute("opacity", (1 - age).toFixed(2));
      }

      // Front cloud sea parts slightly
      if (cloudsFront) {
        cloudsFront.setAttribute("transform", `translate(${(-camDrift * 32).toFixed(2)} ${(camDrift * 14).toFixed(2)})`);
      }

      // Swinging luggage tags drop in at 3.2s, 3.5s, 3.8s
      const animTag = (el, start, x, y) => {
        if (!el) return;
        const p = clamp((t - start) / 0.75);
        const drop = easeOut(p);
        const swing = p > 0 ? Math.sin(p * Math.PI * 3) * (1 - p) * 10 : -14;
        const ty = y + (1 - drop) * 140;
        el.setAttribute("transform", `translate(${x} ${ty.toFixed(2)}) rotate(${swing.toFixed(2)} 0 0)`);
        el.setAttribute("opacity", p > 0 ? "1" : "0");
      };
      animTag(tag1, 3.1, 230, 422);
      animTag(tag2, 3.4, 480, 422);
      animTag(tag3, 3.7, 730, 422);

      if (num1) num1.textContent = String(Math.round(9 * easeOut(clamp((t - 3.2) / 0.9))));
      if (num2) num2.textContent = String(Math.round(4 * easeOut(clamp((t - 3.5) / 0.9))));

      if (ctx && grainCanvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(grainCanvas, 0, 0);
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
