const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const LINES = [
  { start: 0.0, end: 2.0, words: ["Cats", "purr", "when", "they", "feel", "safe,"] },
  { start: 2.0, end: 4.1, words: ["their", "tiny", "joy", "box", "vibrates", "inside,"] },
  { start: 4.1, end: 6.1, words: ["and", "it", "even", "helps", "them", "heal!"] },
];

function createScene(root, { ticksPerSecond }) {
  const cat = root.querySelector(".kawaii-cat");
  const eyesOpen = root.querySelector(".eyes-open");
  const eyesHappy = root.querySelector(".eyes-happy");
  const hand = root.querySelector(".kawaii-hand");
  const purr = root.querySelector(".kawaii-purr");
  const lens = root.querySelector(".kawaii-lens");
  const bulb = root.querySelector(".kawaii-bulb");
  const subs = root.querySelector(".kawaii-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Hand strokes down onto cat head (0.4s -> 1.8s)
      const stroke = smooth(0.4, 1.3, s);
      const hx = mix(650, 505, stroke);
      const hy = mix(165, 226, stroke) + Math.sin(s * 5.0) * 5 * stroke;
      hand.setAttribute("transform", `translate(${hx.toFixed(1)} ${hy.toFixed(1)})`);

      // Cat purr vibration & eye squint after 1.1s
      const happy = smooth(1.05, 1.35, s);
      eyesOpen.setAttribute("opacity", (1 - happy).toFixed(2));
      eyesHappy.setAttribute("opacity", happy.toFixed(2));
      const vib = happy * Math.sin(s * 34) * 1.4;
      cat.setAttribute("transform", `translate(${(480 + vib).toFixed(2)} 326)`);

      // "purr~" text floats up
      const purrP = smooth(1.3, 2.8, s);
      purr.setAttribute("opacity", (Math.sin(purrP * Math.PI) * 0.95).toFixed(3));
      purr.setAttribute("y", mix(260, 224, purrP).toFixed(1));

      // Magnifying glass zooms over cat chest (2.1s -> 4.3s)
      const lensIn = smooth(2.1, 2.7, s);
      const lensScale = lensIn * (1 + Math.sin(lensIn * Math.PI) * 0.12);
      const lx = mix(540, 480, lensIn) + Math.sin(s * 2.2) * 4;
      const ly = mix(390, 356, lensIn) + Math.cos(s * 2.0) * 3;
      lens.setAttribute("transform", `translate(${lx.toFixed(1)} ${ly.toFixed(1)}) scale(${lensScale.toFixed(3)})`);

      // Lightbulb pops at 4.3s
      const bulbP = smooth(4.3, 4.8, s);
      const bulbScale = bulbP * (1 + Math.sin(bulbP * Math.PI) * 0.18);
      bulb.setAttribute("transform", `translate(648 ${(275 + Math.sin(s * 3.5) * 6).toFixed(1)}) scale(${bulbScale.toFixed(3)})`);

      // Word-by-word highlighted cream subtitle pill
      const line = LINES.find((l) => s >= l.start && s < l.end) || LINES[LINES.length - 1];
      const prog = clamp((s - line.start) / (line.end - line.start));
      const activeIdx = Math.min(line.words.length - 1, Math.floor(prog * line.words.length));
      subs.innerHTML = line.words
        .map((w, i) => `<span class="kawaii-word ${i === activeIdx ? "is-active" : ""}">${w}</span>`)
        .join(" ");
    },
    dispose() {},
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
