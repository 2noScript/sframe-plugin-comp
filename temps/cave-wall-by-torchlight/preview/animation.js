import { createCaveWall, mountTorchShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const LINES = [
  { start: 0.0, end: 2.0, words: ["9,000", "years", "ago", "someone", "painted", "this", "herd"] },
  { start: 2.0, end: 4.1, words: ["in", "the", "dark.", "As", "fire", "rises…", "they", "leap."] },
  { start: 4.1, end: 6.1, words: ["The", "first", "movie", "ever", "made."] },
];

function createScene(root, { ticksPerSecond }) {
  const wallCanvas = root.querySelector(".cave-wall");
  const lightCanvas = root.querySelector(".cave-light");
  const wall = createCaveWall(wallCanvas);
  const torch = mountTorchShader(lightCanvas);
  const subs = root.querySelector(".cave-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const panX = mix(10, 260, smooth(0.2, 5.8, s));
      wall.render(panX, s);
      torch.render(s);

      const line = LINES.find((l) => s >= l.start && s < l.end) || LINES[LINES.length - 1];
      const prog = clamp((s - line.start) / (line.end - line.start));
      subs.innerHTML = line.words
        .map((w, i) => {
          const alpha = smooth((i / line.words.length) * 0.65, (i / line.words.length) * 0.65 + 0.25, prog);
          return `<span class="cave-word" style="opacity:${mix(0.2, 1, alpha).toFixed(2)}">${w}</span>`;
        })
        .join("");
    },
    dispose() {
      wall.dispose();
      torch.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
