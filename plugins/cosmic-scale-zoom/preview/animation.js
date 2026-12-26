import { createCosmicRenderer } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const BEATS = [
  { start: 0.0, end: 1.5, html: `You are <span class="cosmic-key">here</span>.` },
  { start: 1.5, end: 3.1, html: `A <span class="cosmic-key">blue</span> dot in space.` },
  { start: 3.1, end: 4.8, html: `A speck of <span class="cosmic-key">stardust</span>.` },
  { start: 4.8, end: 6.1, html: `…and you're still <span class="cosmic-joke">stressed</span> about deadlines?` },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".cosmic-canvas");
  const renderer = createCosmicRenderer(canvas);
  const expEl = root.querySelector(".cosmic-exp");
  const subs = root.querySelector(".cosmic-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Zoom out exp 0 -> 24 from 0.2s to 4.7s, then snap back to 0 at 4.85s..5.25s
      const zoomOut = smooth(0.2, 4.7, s) * 24;
      const snapBack = smooth(4.85, 5.25, s);
      const exp = mix(zoomOut, 0, snapBack);

      renderer.render(exp, s);
      expEl.textContent = String(Math.round(exp));

      const beat = BEATS.find((b) => s >= b.start && s < b.end) || BEATS[BEATS.length - 1];
      subs.innerHTML = beat.html;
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
