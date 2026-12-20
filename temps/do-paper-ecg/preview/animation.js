import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".ecg-canvas"));

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const traceP = smooth(0.2, 4.6, t);
      const tearP = smooth(3.1, 3.6, t);
      const stitchP = smooth(4.0, 5.2, t);
      paint.render(t, { traceP, tearP, stitchP });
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
