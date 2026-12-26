import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const grid = mountCanvas(root.querySelector(".grid-canvas"));
  const parcels = [1, 2, 3].map((n) => root.querySelector(`.parcel-${n}`));
  const layerBlack = root.querySelector(".layer-black");
  const layerBlue = root.querySelector(".layer-blue");
  const layerRed = root.querySelector(".layer-red");

  grid.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Yellow parcels scroll upward continuously
      parcels.forEach((p, idx) => {
        const y = (((420 - idx * 160 - t * 65) % 480) + 480) % 480 + 30;
        p.setAttribute("transform", `translate(175 ${y})`);
      });

      // 3 ink stamp layers slam onto the map sequentially
      layerBlack.setAttribute("opacity", String(smooth(0.8, 1.35, t)));
      layerBlue.setAttribute("opacity", String(smooth(1.9, 2.45, t)));
      layerRed.setAttribute("opacity", String(smooth(3.0, 3.6, t)));
    },
    dispose() {
      grid.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
