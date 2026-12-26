import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const halftone = mountCanvas(root.querySelector(".halftone-canvas"));
  const ant = root.querySelector(".pulp-ant");
  const cat = root.querySelector(".pulp-cat");
  const hero = root.querySelector(".pulp-hero");
  const spray = root.querySelector(".spray-cloud");
  const stamp = root.querySelector(".end-stamp");
  const badge = root.querySelector(".brand-badge");

  halftone.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Ant menaces, then shrinks back when sprayed
      const menace = Math.sin(t * 7) * 5 * (1 - smooth(2.6, 3.6, t));
      const retreat = smooth(2.6, 3.8, t);
      ant.setAttribute("transform", `translate(${468 - retreat * 18} ${296 + menace + retreat * 16}) scale(${1 - retreat * 0.28}) rotate(${retreat * -12})`);

      // Cat trembles early, relaxes after 3.2s
      const shiver = (1 - smooth(2.8, 3.4, t)) * Math.sin(t * 28) * 3;
      cat.setAttribute("transform", `translate(${278 + shiver} 352)`);

      // Hero slides in from right at 1.4s - 2.1s
      const heroIn = smooth(1.4, 2.1, t);
      hero.setAttribute("transform", `translate(${760 - heroIn * 92} 318)`);

      // Spray cloud puffs 2.1s - 3.6s
      const sprayOn = t >= 2.1 && t <= 3.7 ? Math.sin(clamp01((t - 2.1) / 1.6) * Math.PI) : 0;
      const sprayScale = 0.7 + 0.55 * smooth(2.1, 3.4, t);
      spray.setAttribute("opacity", String(sprayOn));
      spray.setAttribute("transform", `translate(${600 - smooth(2.1, 3.5, t) * 55} 304) scale(${sprayScale})`);

      // "...THE END." stamp slams at 3.8s
      const stampP = smooth(3.8, 4.15, t);
      const stampScale = stampP > 0 ? 1.35 - 0.35 * stampP : 0;
      stamp.setAttribute("opacity", stampP > 0.01 ? "1" : "0");
      stamp.setAttribute("transform", `translate(480 462) rotate(-9) scale(${stampScale})`);

      // Brand starburst badge pops at 4.5s
      const badgeP = smooth(4.5, 4.9, t);
      badge.setAttribute("opacity", badgeP > 0.01 ? "1" : "0");
      badge.setAttribute("transform", `translate(650 452) scale(${badgeP})`);
    },
    dispose() {
      halftone.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
