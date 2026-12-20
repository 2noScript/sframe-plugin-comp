import { createFeltRenderer } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const LINES = [
  { start: 0.0, end: 2.1, html: `The little lighthouse <span class="felt-yellow">feared</span> the dark.` },
  { start: 2.1, end: 4.1, html: `But that night… it <span class="felt-yellow">shone</span> anyway.` },
  { start: 4.1, end: 6.1, html: `And the lost boat <span class="felt-yellow">found</span> its way home.` },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".felt-canvas");
  const renderer = createFeltRenderer(canvas);
  const bulb = root.querySelector(".lantern-bulb");
  const beam = root.querySelector(".felt-light-beam");
  const eyesOpen = root.querySelector(".lh-eyes-open");
  const eyesShut = root.querySelector(".lh-eyes-shut");
  const stars = root.querySelector(".felt-stars");
  const boat = root.querySelector(".felt-boat");
  const subs = root.querySelector(".felt-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const night = smooth(0.4, 2.0, s);
      renderer.render(night, s);

      // Lighthouse shuts eyes briefly (1.5s..2.3s), then beams bravely (2.4s+)
      const shut = smooth(1.4, 1.7, s) * (1 - smooth(2.3, 2.6, s));
      eyesOpen.setAttribute("opacity", (1 - shut).toFixed(2));
      eyesShut.setAttribute("opacity", shut.toFixed(2));

      const lit = smooth(2.35, 2.85, s);
      bulb.setAttribute("opacity", mix(0.25, 1, lit).toFixed(3));
      beam.setAttribute("opacity", (lit * (0.78 + 0.14 * Math.sin(s * 2.5))).toFixed(3));
      const beamSweep = Math.sin(s * 1.1) * 42;
      beam.setAttribute("points", `295,186 880,${(110 + beamSweep).toFixed(1)} 880,${(310 + beamSweep).toFixed(1)}`);

      // Embroidered gold stars bloom
      stars.setAttribute("opacity", smooth(2.9, 3.8, s).toFixed(3));

      // Little felt boat sails safely toward the lighthouse
      const bx = mix(785, 535, smooth(2.5, 5.7, s));
      const by = 354 + Math.sin(s * 2.6) * 7;
      const bRot = Math.sin(s * 2.6 - 0.4) * 4;
      boat.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${bRot.toFixed(2)})`);

      const line = LINES.find((l) => s >= l.start && s < l.end) || LINES[LINES.length - 1];
      subs.innerHTML = line.html;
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
