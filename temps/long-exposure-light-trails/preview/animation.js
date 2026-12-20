import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".light-canvas"));
  const endEl = root.querySelector("[data-end]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const wordProgress = smooth(2.1, 4.1, t);
      const trailDim = smooth(4.3, 5.2, t);
      paint.render(t, { wordProgress, trailDim });
      endEl.style.opacity = String(smooth(4.4, 5.1, t));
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
