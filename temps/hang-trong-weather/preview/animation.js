import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paper = mountCanvas(root.querySelector(".do-paper"));
  const cloudL = root.querySelector(".cloud-left");
  const cloudR = root.querySelector(".cloud-right");
  const cloudC = root.querySelector(".cloud-center");
  const drop = root.querySelector(".raindrop");
  const ripple = root.querySelector(".ripple-circle");
  const seal = root.querySelector(".ht-seal");
  const cards = [
    { el: root.querySelector(".card-1"), x: 215, y: 412, r: -10, a: 1.0, b: 1.45 },
    { el: root.querySelector(".card-2"), x: 390, y: 402, r: -3, a: 1.35, b: 1.8 },
    { el: root.querySelector(".card-3"), x: 570, y: 402, r: 3, a: 1.7, b: 2.15 },
    { el: root.querySelector(".card-4"), x: 745, y: 412, r: 10, a: 2.05, b: 2.5 },
  ];

  paper.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      const cIn = smooth(0.0, 0.7, t);
      const drift = Math.sin(t * 1.8) * 10;
      cloudL.setAttribute("transform", `translate(${50 + cIn * 100 + drift} 185)`);
      cloudR.setAttribute("transform", `translate(${910 - cIn * 100 - drift} 185)`);
      cloudC.setAttribute("transform", `translate(480 ${180 + Math.sin(t * 2.4) * 4})`);

      // 4 forecast cards flip in sequentially
      for (const c of cards) {
        const p = smooth(c.a, c.b, t);
        c.el.setAttribute("transform", `translate(${c.x} ${c.y}) rotate(${c.r}) scale(${p} 1)`);
        c.el.setAttribute("opacity", p > 0.02 ? "1" : "0");
      }

      // Raindrop falls 3.3s -> 3.8s, then ripple expands 3.8s -> 4.6s
      const dropP = clamp01((t - 3.3) / 0.5);
      drop.setAttribute("opacity", t >= 3.3 && t <= 3.85 ? "1" : "0");
      drop.setAttribute("transform", `translate(0 ${dropP * 50})`);

      const ripP = smooth(3.8, 4.7, t);
      ripple.setAttribute("r", String(ripP * 580));

      // Vermilion seal slams at 4.5s
      const sp = smooth(4.5, 4.85, t);
      seal.setAttribute("opacity", sp > 0.02 ? "1" : "0");
      seal.setAttribute("transform", `translate(865 455) rotate(-4) scale(${sp > 0 ? 1.35 - 0.35 * sp : 0})`);
    },
    dispose() {
      paper.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
