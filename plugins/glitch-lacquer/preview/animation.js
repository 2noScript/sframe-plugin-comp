import { mountCanvas, mountShader } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const srcCanvas = root.querySelector(".lacquer-canvas");
  const paint = mountCanvas(srcCanvas);
  const shader = mountShader(root.querySelector(".lacquer-shader"), srcCanvas);
  const hudL = root.querySelector("[data-hud-l]");
  const hudR = root.querySelector("[data-hud-r]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Glitch RGB split peaks at 1.0-3.8s, then locks sharply at 4.0s
      const split = smooth(0.8, 1.5, t) * (1 - smooth(3.6, 4.1, t)) * (0.65 + 0.35 * Math.abs(Math.sin(t * 9)));
      shader.render(t, split);

      const px = Math.round(split * 14);
      hudL.innerHTML = `R +${px}<br>G ±0<br>B −${px}`;
      const beat = t < 1.5 ? 1 : t < 2.8 ? 2 : t < 4.0 ? 3 : 4;
      hudR.textContent = `BEAT LOCK 0${beat}/04`;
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
