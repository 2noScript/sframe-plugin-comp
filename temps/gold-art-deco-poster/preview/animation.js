const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const rays = root.querySelector("[data-rays]");
  const clock = root.querySelector("[data-clock]");
  const hand = root.querySelector("[data-hand]");
  const eye = root.querySelector("[data-eye]");
  const sparkles = root.querySelector("[data-sparkles]");
  const btn = root.querySelector("[data-btn]");

  const ns = "http://www.w3.org/2000/svg";
  if (rays && rays.childElementCount === 0) {
    for (let i = 0; i < 24; i++) {
      const a0 = (i * Math.PI * 2) / 24;
      const a1 = a0 + Math.PI / 36;
      const p = document.createElementNS(ns, "polygon");
      p.setAttribute(
        "points",
        `0,0 ${(Math.cos(a0) * 380).toFixed(1)},${(Math.sin(a0) * 380).toFixed(1)} ${(Math.cos(a1) * 380).toFixed(1)},${(Math.sin(a1) * 380).toFixed(1)}`
      );
      p.setAttribute("fill", "url(#goldGrad)");
      p.setAttribute("opacity", "0.35");
      rays.appendChild(p);
    }
  }

  const stars = [];
  if (sparkles && sparkles.childElementCount === 0) {
    for (let i = 0; i < 12; i++) {
      const p = document.createElementNS(ns, "path");
      p.setAttribute("d", "M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z");
      sparkles.appendChild(p);
      stars.push({
        el: p,
        x: 120 + hash(i * 3.1) * 720,
        y: 65 + hash(i * 7.7) * 360,
        phase: hash(i * 11.3) * Math.PI * 2,
      });
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Clock ticks & rings (0 - 1.8s)
      if (clock) {
        const ringShake = t > 1.0 && t < 1.7 ? Math.sin(t * 55) * 4 : 0;
        const shrink = clamp((t - 1.65) / 0.35);
        clock.setAttribute("opacity", String(1 - shrink));
        clock.setAttribute("transform", `translate(480 225) rotate(${ringShake.toFixed(1)}) scale(${(1 - shrink * 0.4).toFixed(3)})`);
      }
      if (hand) {
        hand.setAttribute("transform", `rotate(${(t * 140).toFixed(1)})`);
      }

      // Eye opens & sunburst rays shimmer (1.8s - 6.0s)
      const eyeP = easeInOut(clamp((t - 1.8) / 0.55));
      if (eye) {
        eye.setAttribute("opacity", String(eyeP));
        eye.setAttribute("transform", `translate(480 225) scale(1 ${Math.max(0.05, eyeP).toFixed(3)})`);
      }
      if (rays) {
        rays.setAttribute("opacity", String(eyeP));
        rays.setAttribute("transform", `translate(480 225) rotate(${(t * 5).toFixed(2)})`);
      }

      // Twinkling 4-point stars
      for (const s of stars) {
        const sc = Math.max(0, Math.sin(t * 3.2 + s.phase));
        s.el.setAttribute("transform", `translate(${s.x.toFixed(0)} ${s.y.toFixed(0)}) scale(${sc.toFixed(2)})`);
      }

      if (btn) {
        btn.style.opacity = String(easeInOut(clamp((t - 3.8) / 0.5)));
      }
    },
    dispose() {
      // Pure SVG/DOM stateless render
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
