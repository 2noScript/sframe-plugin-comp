import { mountShader } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const shader = mountShader(root.querySelector(".psych-shader"));
  const mango = root.querySelector(".mango-intro");
  const cup = root.querySelector(".cup-reveal");
  const title = root.querySelector(".psych-title");
  const plate = root.querySelector("[data-plate]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      shader.render(t);

      // Title gently waves
      title.setAttribute("transform", `translate(480 ${76 + Math.sin(t * 3.2) * 5}) rotate(${Math.sin(t * 2.1) * 1.8})`);

      // Mango intro shrinks/swirls away at 1.4-2.2s
      const mangoOut = smooth(1.4, 2.2, t);
      const mScale = (1 - mangoOut) * (1 + 0.08 * Math.sin(t * 4));
      mango.setAttribute("transform", `translate(480 280) scale(${Math.max(0, mScale)}) rotate(${mangoOut * 140})`);
      mango.setAttribute("opacity", String(1 - mangoOut));

      // Cup & ray ring bloom in at 2.1-3.1s
      const cupP = smooth(2.1, 3.0, t);
      cup.setAttribute("opacity", cupP > 0.02 ? "1" : "0");
      cup.setAttribute("transform", `translate(480 ${250 + Math.sin(t * 2.5) * 4}) scale(${cupP})`);

      // Name plate slides up at 4.0-4.6s
      const pp = smooth(4.0, 4.6, t);
      plate.style.transform = `translate(-50%, ${140 * (1 - pp)}px)`;
    },
    dispose() {
      shader.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
