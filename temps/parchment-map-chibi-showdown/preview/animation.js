import { createMapRenderer } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".map-canvas");
  const renderer = createMapRenderer(canvas);
  const seal = root.querySelector(".map-seal");
  const march = root.querySelector(".map-march");
  const chibiA = root.querySelector(".map-chibi-a");
  const chibiB = root.querySelector(".map-chibi-b");
  const swords = root.querySelector(".map-swords");
  const ribbon = root.querySelector(".map-ribbon");

  const marchLen = 520;
  march.setAttribute("stroke-dasharray", "10 8");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Territory highlights
      const litA = smooth(0.4, 1.2, s);
      const litB = smooth(1.3, 2.2, s);
      renderer.render(litA, litB);

      // Wax seal slams down at 0.25s..0.65s
      const sealP = smooth(0.25, 0.65, s);
      seal.setAttribute("opacity", sealP.toFixed(3));
      seal.setAttribute("transform", `translate(106 104) scale(${mix(1.75, 1.0, sealP).toFixed(3)})`);

      // Dashed march path draws across
      const marchP = smooth(1.6, 3.4, s);
      march.setAttribute("opacity", marchP > 0.01 ? "0.9" : "0");
      march.setAttribute("stroke-dashoffset", String(((1 - marchP) * marchLen).toFixed(1)));

      // Chibis hop & advance toward collision center
      const clash = smooth(2.6, 4.1, s);
      const ax = mix(225, 412, clash);
      const ay = 315 - Math.abs(Math.sin(s * 5.2)) * 10 * (1 - clash * 0.4);
      const bx = mix(730, 548, clash);
      const by = 300 - Math.abs(Math.cos(s * 5.2)) * 8 * (1 - clash * 0.4);
      chibiA.setAttribute("transform", `translate(${ax.toFixed(1)} ${ay.toFixed(1)})`);
      chibiB.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)})`);

      // Crossed swords pop on clash
      const swordP = smooth(3.9, 4.35, s);
      const swordScale = swordP * (1 + Math.sin(swordP * Math.PI) * 0.22);
      swords.setAttribute("transform", `translate(480 250) scale(${swordScale.toFixed(3)})`);

      // CTA ribbon slides up
      const ribP = smooth(4.5, 5.1, s);
      ribbon.style.opacity = ribP.toFixed(3);
      ribbon.style.transform = `translate(-50%, ${mix(18, 0, ribP).toFixed(1)}px)`;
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
