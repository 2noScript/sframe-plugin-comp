import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".speed-canvas"));
  const hero = root.querySelector(".anime-hero");
  const shadow = root.querySelector(".hero-shadow");
  const punchArm = root.querySelector(".punch-arm");
  const kickLeg = root.querySelector(".kick-leg");
  const impact = root.querySelector(".impact-star");
  const shockwave = root.querySelector(".shockwave");
  const dust = root.querySelector(".dust-puffs");
  const plate = root.querySelector("[data-plate]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Beat 1 (0.3-1.5s): giant punch toward camera
      const punchP = t >= 0.3 && t <= 1.6 ? Math.sin(clamp01((t - 0.3) / 1.3) * Math.PI) : 0;
      punchArm.setAttribute("transform", `scale(${1 + punchP * 1.15}) translate(${punchP * 16} 0)`);

      // Impact flash & shockwave at 0.85s - 1.55s
      const hitP = clamp01((t - 0.8) / 0.65);
      const hitVis = t >= 0.8 && t <= 1.55 ? Math.sin(hitP * Math.PI) : 0;
      impact.setAttribute("opacity", String(hitVis));
      impact.setAttribute("transform", `translate(560 310) scale(${0.4 + hitP * 1.4}) rotate(${hitP * 25})`);
      shockwave.setAttribute("opacity", String(hitVis * 0.9));
      shockwave.setAttribute("rx", String(20 + hitP * 160));
      shockwave.setAttribute("ry", String(44 + hitP * 220));

      // Beat 2 (1.8-3.8s): high kick & jump arc
      const jumpP = t >= 1.8 && t <= 3.7 ? Math.sin(clamp01((t - 1.8) / 1.9) * Math.PI) : 0;
      const hx = 460 + (smooth(1.8, 3.7, t) - 0.5) * 40;
      const hy = 320 - jumpP * 78;
      hero.setAttribute("transform", `translate(${hx} ${hy}) scale(${1 + punchP * 0.08})`);
      shadow.setAttribute("cx", String(hx));
      shadow.setAttribute("rx", String(82 - jumpP * 28));
      kickLeg.setAttribute("transform", `rotate(${-jumpP * 68} 0 36)`);

      // Dust puffs on landing (3.5s - 4.3s)
      const dustP = t >= 3.45 && t <= 4.3 ? Math.sin(clamp01((t - 3.45) / 0.85) * Math.PI) : 0;
      dust.setAttribute("opacity", String(dustP));

      // Speed lines intensity during punch & jump
      const speedIntensity = Math.max(punchP, jumpP * 0.7);
      paint.render(t, speedIntensity);

      // End name plate slides in (4.1s - 4.65s)
      const plateP = smooth(4.1, 4.65, t);
      plate.style.transform = `skewX(-4deg) translateX(${-460 * (1 - plateP)}px)`;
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
