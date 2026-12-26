import { mountCanvas, mountShader } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".pin-canvas"));
  const shader = mountShader(root.querySelector(".sonar-shader"));
  const scoreEl = root.querySelector("[data-score]");
  const targetsEl = root.querySelector("[data-targets]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const sevenReveal = smooth(3.8, 4.7, t);

      paint.render(t, sevenReveal);
      shader.render(t);

      const hits = Math.min(7, Math.floor(t / 0.55));
      scoreEl.textContent = `SCORE ${String(hits * 500 + (sevenReveal > 0.5 ? 4000 : 0)).padStart(6, "0")}`;
      targetsEl.textContent = `TARGETS ${hits}/7`;
    },
    dispose() {
      shader.dispose();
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
