import { createPixelRenderer } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".crt-canvas");
  const renderer = createPixelRenderer(canvas);
  const coinVal = root.querySelector(".coin-val");
  const scoreVal = root.querySelector(".score-val");
  const blink = root.querySelector(".crt-blink");
  const rank = root.querySelector(".crt-rank");
  const cta = root.querySelector(".crt-cta");

  const coinTimes = [1.1, 1.8, 2.5, 3.2, 3.9];

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      renderer.render(s);

      // Coin & score counters
      const coins = coinTimes.filter((t) => s >= t).length;
      const bonus = s >= 3.65 ? 1200 : 0;
      const score = coins * 800 + bonus;
      coinVal.textContent = `×${String(coins).padStart(2, "0")}`;
      scoreVal.textContent = String(score).padStart(5, "0");

      // Blinking word 2 (yellow <-> blue every 0.5s)
      blink.style.color = Math.floor(s * 2) % 2 === 0 ? "#ffe34d" : "#3fa9f5";

      // Ranking board pops after "?" block bonk at 3.65s
      const rankP = smooth(3.65, 4.05, s);
      const rankScale = rankP * (1 + Math.sin(rankP * Math.PI) * 0.16);
      rank.style.transform = `translateX(-50%) scale(${rankScale.toFixed(3)})`;

      // Blinking PRESS START
      cta.style.opacity = Math.floor(s * 2.5) % 2 === 0 ? "1" : "0.45";
    },
    dispose() {
      renderer.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
