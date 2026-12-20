import { mountCanvas } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paper = mountCanvas(root.querySelector(".paper-canvas"));
  const halo = root.querySelector(".halo-ring");
  const iris = root.querySelector(".iris-bloom");
  const leaves = [1, 2, 3].map((n) => root.querySelector(`.leaf-${n}`));
  const plate = root.querySelector(".name-plate");
  const ribbon = root.querySelector(".gold-ribbon");

  paper.render();

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      halo.setAttribute("transform", `translate(480 205) rotate(${t * 8})`);

      // Giant iris blooms forward (0.5-1.8s) then settles into bouquet (2.0-3.3s)
      const bloom = smooth(0.4, 1.5, t) * (1 - smooth(2.0, 3.2, t));
      const scale = 0.72 + bloom * 0.95;
      iris.setAttribute("transform", `translate(480 ${315 - bloom * 45}) scale(${scale})`);

      // Falling maple leaves
      leaves.forEach((leaf, idx) => {
        const y = ((t * 55 + idx * 140) % 440) + 40;
        const x = 320 + idx * 130 + Math.sin(t * 2.2 + idx) * 24;
        leaf.setAttribute("transform", `translate(${x} ${y}) rotate(${t * 60 + idx * 45})`);
      });

      // Name plate & gold ribbon
      const plateP = smooth(3.4, 4.1, t);
      plate.setAttribute("opacity", String(plateP));
      plate.setAttribute("transform", `translate(480 ${452 - plateP * 16})`);

      const ribP = smooth(4.0, 4.65, t);
      ribbon.setAttribute("opacity", ribP > 0.02 ? "1" : "0");
      ribbon.setAttribute("transform", `translate(480 486) scale(${ribP} 1)`);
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
