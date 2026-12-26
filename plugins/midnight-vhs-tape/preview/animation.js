import { mountShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const LINES = [
  { start: 0.0, end: 1.8, text: "This house only appears at midnight." },
  { start: 1.8, end: 3.1, text: "If you see the attic light on…" },
  { start: 3.1, end: 4.3, text: "…DON'T look away." },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".vhs-shader");
  const shader = mountShader(canvas);
  const house = root.querySelector(".vhs-house");
  const atticGlow = root.querySelector(".attic-glow");
  const atticLit = root.querySelector(".attic-lit");
  const atticFigure = root.querySelector(".attic-figure");
  const secEl = root.querySelector(".vhs-sec");
  const tracking = root.querySelector(".vhs-tracking");
  const subs = root.querySelector(".vhs-subs");
  const alertEl = root.querySelector(".vhs-alert");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Tracking glitch spike between 3.7s and 4.35s
      const glitch = s > 3.7 && s < 4.4 ? Math.sin(((s - 3.7) / 0.7) * Math.PI) : 0.08;
      shader.render(s, glitch);
      tracking.style.opacity = s > 3.75 && s < 4.35 ? "1" : "0";

      // Digital zoom into the house (1.0 -> 1.38)
      const zoom = mix(1.0, 1.38, smooth(0.4, 4.3, s));
      house.setAttribute("transform", `translate(480 320) scale(${zoom.toFixed(3)})`);

      // Attic light switches on at 1.65s revealing silhouette
      const lit = smooth(1.6, 1.9, s);
      atticGlow.setAttribute("opacity", lit.toFixed(3));
      atticLit.setAttribute("opacity", lit.toFixed(3));
      atticFigure.setAttribute("opacity", smooth(2.0, 2.3, s).toFixed(3));

      // Camcorder second counter
      secEl.textContent = String(10 + Math.floor(s)).padStart(2, "0");

      // Subtitles before alert cut
      if (s < 4.35) {
        const line = LINES.find((l) => s >= l.start && s < l.end) || LINES[LINES.length - 1];
        subs.innerHTML = `<span class="vhs-sub-box">${line.text}</span>`;
        subs.style.opacity = "1";
      } else {
        subs.style.opacity = "0";
      }

      // Blue Emergency Alert screen cut at 4.4s
      alertEl.style.opacity = s >= 4.4 ? "1" : "0";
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
