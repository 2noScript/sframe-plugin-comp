import { mountCanvas, mountShader } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const shader = mountShader(root.querySelector(".kaleido-shader"));
  const paint = mountCanvas(root.querySelector(".kaleido-canvas"));
  const pill = root.querySelector("[data-pill]");
  const numEl = root.querySelector("[data-num]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const bloom = smooth(2.8, 4.2, t);
      shader.render(t);
      paint.render(t, bloom);

      const pillP = smooth(3.4, 4.0, t);
      pill.style.transform = `translate(-50%, ${100 * (1 - pillP)}px)`;
      const countP = smooth(3.6, 5.4, t);
      numEl.textContent = Math.round(countP * 3650000).toLocaleString("en-US");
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
