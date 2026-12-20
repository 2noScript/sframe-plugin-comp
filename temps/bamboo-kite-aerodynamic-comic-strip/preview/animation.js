import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".kite-canvas"));
  const kite = root.querySelector(".bamboo-kite");
  const burst = root.querySelector(".zoom-burst");
  const bubble = root.querySelector(".kite-bubble");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const fly = smooth(0.25, 4.4, t);
      const kx = 145 + fly * 635;
      const ky = 360 - fly * 135 + Math.sin(t * 4.2) * 14;
      const rot = 22 - fly * 10 + Math.sin(t * 3.5) * 4;

      kite.setAttribute("transform", `translate(${kx} ${ky}) rotate(${rot})`);
      paint.render(t, kx, ky);

      const bp = smooth(3.35, 3.85, t);
      burst.setAttribute("opacity", bp > 0.02 ? "1" : "0");
      burst.setAttribute("transform", `translate(638 245) rotate(-10) scale(${bp > 0 ? 1.25 - 0.25 * bp : 0})`);

      bubble.setAttribute("opacity", String(smooth(4.0, 4.55, t)));
    },
    dispose() {
      paint.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
