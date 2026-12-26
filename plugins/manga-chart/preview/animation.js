import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const screen = mountCanvas(root.querySelector(".screentone-canvas"));
  const candles = [1, 2, 3, 4, 5, 6].map((n) => root.querySelector(`.c-${n}`));
  const rocket = root.querySelector(".green-rocket");
  const shards = root.querySelector(".shards");
  const boom = root.querySelector(".boom-star");
  const bubble = root.querySelector(".speech-bubble");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Candlesticks appear 0.2s - 2.2s
      candles.forEach((c, i) => {
        const p = smooth(0.2 + i * 0.3, 0.45 + i * 0.3, t);
        c.setAttribute("opacity", String(p));
      });

      // Giant green candlestick shoots up & breaks top border (2.4s - 3.0s)
      const rp = smooth(2.4, 2.95, t);
      rocket.setAttribute("transform", `translate(770 330) scale(1 ${rp})`);

      // Shards + BOOM! star + speed lines
      const burst = smooth(2.75, 3.15, t);
      shards.setAttribute("opacity", burst > 0.02 ? "1" : "0");
      shards.setAttribute("transform", `translate(0 ${-burst * 14})`);

      boom.setAttribute("opacity", burst > 0.02 ? "1" : "0");
      boom.setAttribute("transform", `translate(595 140) rotate(-8) scale(${burst > 0 ? 1.25 - 0.25 * burst : 0})`);

      screen.render(t, burst);

      // Speech bubble pops in (3.8s - 4.4s)
      bubble.setAttribute("opacity", String(smooth(3.8, 4.4, t)));
    },
    dispose() {
      screen.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
