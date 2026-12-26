import { mountShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const LINES = [
  { start: 0.1, end: 2.0, words: ["For", "80", "years,"] },
  { start: 2.0, end: 4.1, words: ["one", "lonely", "whale", "still", "sings"] },
  { start: 4.1, end: 6.1, words: ["on", "12", "Hz", "waves", "across", "the", "deep."] },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".ocean-shader");
  const shader = mountShader(canvas);

  const whale = root.querySelector(".ocean-whale");
  const pod = root.querySelector(".ocean-pod");
  const rings = Array.from(root.querySelectorAll(".ocean-ring"));
  const freqTag = root.querySelector(".ocean-freq-tag");
  const causticBack = root.querySelector(".ocean-caustic-back");
  const waveStrip = root.querySelector(".ocean-wave-strip");
  const subs = root.querySelector(".ocean-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      shader.render(s);

      // Slow whale glide from right to left + gentle vertical undulation
      const wx = mix(548, 438, smooth(0, 6, s));
      const wy = 248 + Math.sin(s * 1.15) * 9;
      const wRot = Math.sin(s * 1.15 - 0.6) * 2.2;
      whale.setAttribute("transform", `translate(${wx.toFixed(2)} ${wy.toFixed(2)}) rotate(${wRot.toFixed(2)})`);
      causticBack.setAttribute("opacity", (0.16 + 0.12 * Math.sin(s * 2.4)).toFixed(3));

      // Distant pod parallax
      const px = mix(0, 34, s / 6);
      pod.setAttribute("transform", `translate(${px.toFixed(2)} 0)`);

      // Acoustic rings radiating from whale head
      const emitterX = wx - 110;
      const emitterY = wy - 4;
      rings.forEach((ring, i) => {
        const phase = ((s * 0.42 + i / rings.length) % 1 + 1) % 1;
        const r = 18 + phase * 125;
        const op = Math.sin(phase * Math.PI) * 0.72;
        ring.setAttribute("cx", emitterX.toFixed(2));
        ring.setAttribute("cy", emitterY.toFixed(2));
        ring.setAttribute("r", r.toFixed(2));
        ring.setAttribute("opacity", op.toFixed(3));
      });

      // Frequency tag rides the lead ring
      const leadPhase = ((s * 0.42) % 1 + 1) % 1;
      const leadR = 18 + leadPhase * 125;
      const tagX = emitterX - leadR * 0.72;
      const tagY = emitterY - leadR * 0.68;
      freqTag.setAttribute("transform", `translate(${tagX.toFixed(2)} ${tagY.toFixed(2)})`);
      freqTag.setAttribute("opacity", clamp(Math.sin(leadPhase * Math.PI) * 1.3).toFixed(3));

      // Bottom acoustic waveform strip (960x540 space, y = 508)
      const pts = [];
      for (let x = 72; x <= 888; x += 6) {
        const nx = (x - 480) / 408;
        const env = Math.exp(-nx * nx * 4.5);
        const y = 508 + Math.sin(x * 0.08 - s * 5.2) * Math.cos(x * 0.03 + s * 2.1) * 10 * env;
        pts.push(`${x === 72 ? "M" : "L"}${x} ${y.toFixed(1)}`);
      }
      waveStrip.setAttribute("d", pts.join(" "));

      // Poetic serif subtitles word-by-word fade in
      const line = LINES.find((l) => s >= l.start && s < l.end) || LINES[LINES.length - 1];
      const prog = clamp((s - line.start) / (line.end - line.start));
      const fadeOut = s < 5.9 ? 1 - smooth(line.end - 0.18, line.end, s) : 1;
      subs.style.opacity = fadeOut.toFixed(3);
      subs.innerHTML = line.words
        .map((w, idx) => {
          const wordAlpha = smooth(idx / line.words.length * 0.65, idx / line.words.length * 0.65 + 0.25, prog);
          return `<span class="ocean-word" style="opacity:${mix(0.18, 1, wordAlpha).toFixed(3)}">${w}</span>`;
        })
        .join(" ");
    },
    dispose() {
      shader.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
