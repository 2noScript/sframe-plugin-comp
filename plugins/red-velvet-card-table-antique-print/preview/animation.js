import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const velvet = mountCanvas(root.querySelector(".velvet-canvas"));
  const center = root.querySelector(".card-center");
  const left = root.querySelector(".card-left");
  const right = root.querySelector(".card-right");
  const flame = root.querySelector(".candle-flame");
  const halo = root.querySelector(".flame-halo");
  const sparkles = root.querySelector(".sparkles");
  const oracle = root.querySelector("[data-oracle]");

  const setFlipCard = (group, x, y, rot, scale, flipP) => {
    const sx = Math.cos(Math.PI * flipP);
    const showFront = sx < 0;
    group.setAttribute("transform", `translate(${x} ${y}) rotate(${rot}) scale(${Math.abs(sx) * scale} ${scale})`);
    group.querySelector(".card-back").setAttribute("opacity", showFront ? "0" : "1");
    group.querySelector(".card-front").setAttribute("opacity", showFront ? "1" : "0");
  };

  velvet.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Candle flicker & sparkles
      const flick = 0.94 + 0.06 * Math.sin(t * 17.3) * Math.cos(t * 11.1);
      flame.setAttribute("transform", `scale(${0.92 + 0.1 * Math.sin(t * 13)} ${flick})`);
      halo.setAttribute("opacity", String(0.85 + 0.15 * Math.sin(t * 11)));
      sparkles.setAttribute("opacity", String(0.45 + 0.55 * Math.abs(Math.sin(t * 3.5))));

      // Center card flips & zooms in (0.4-1.2s), holds (1.2-2.2s), settles back (2.2-2.9s)
      const cFlip = smooth(0.4, 1.0, t);
      const zoomUp = smooth(0.4, 1.15, t) * (1 - smooth(2.2, 2.9, t));
      const cScale = 1 + 0.42 * zoomUp;
      setFlipCard(center, 480, 240 - 18 * zoomUp, 0, cScale, cFlip);

      // Left & right cards flip face-up sequentially (2.6-3.8s)
      setFlipCard(left, 275, 245, -6, 1, smooth(2.6, 3.3, t));
      setFlipCard(right, 685, 245, 6, 1, smooth(3.1, 3.8, t));

      // Oracle paper card slides up (3.9-4.5s)
      const op = smooth(3.9, 4.5, t);
      oracle.style.transform = `translate(-50%, ${120 * (1 - op)}px)`;
    },
    dispose() {
      velvet.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
