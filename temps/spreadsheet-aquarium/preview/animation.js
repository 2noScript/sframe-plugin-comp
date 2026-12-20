import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".aqua-canvas"));
  const winner = root.querySelector("[data-winner]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const selectP = smooth(3.4, 4.3, t);
      paint.render(t, selectP);
      winner.style.transform = `translate(-50%, ${90 * (1 - smooth(3.8, 4.5, t))}px)`;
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
