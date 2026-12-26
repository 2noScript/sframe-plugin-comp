import { mountShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

const BEATS = [
  { start: 0.0, end: 2.0, words: [{ text: "Ship", key: false }, { text: "docked", key: false }, { text: "at", key: false }, { text: "dawn.", key: true }] },
  { start: 2.0, end: 4.1, words: [{ text: "Lamps", key: false }, { text: "still", key: true }, { text: "burning,", key: true }, { text: "log", key: false }, { text: "unfinished.", key: false }] },
  { start: 4.1, end: 6.1, words: [{ text: "Yet", key: false }, { text: "no", key: true }, { text: "one", key: true }, { text: "on", key: false }, { text: "board.", key: false }] },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".noir-shader");
  const shader = mountShader(canvas);

  const ship = root.querySelector(".noir-ship");
  const waves = root.querySelector(".noir-waves");
  const clue1 = root.querySelector(".noir-clue-1");
  const clue2 = root.querySelector(".noir-clue-2");
  const yearText = root.querySelector(".noir-year-text");
  const cursor = root.querySelector(".noir-cursor");
  const stamp = root.querySelector(".noir-stamp");
  const flashEl = root.querySelector(".noir-flash");
  const subs = root.querySelector(".noir-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Lightning flash peak around 4.1s
      const flash = Math.exp(-Math.pow((s - 4.1) / 0.11, 2)) * 0.85;
      shader.render(s, flash);
      flashEl.style.opacity = (flash * 0.55).toFixed(3);

      // Ship pitching gently on stormy waves
      const sy = 295 + Math.sin(s * 1.8) * 6;
      const sx = 510 + Math.cos(s * 0.9) * 4;
      const sRot = Math.sin(s * 1.5 - 0.5) * 2.8;
      ship.setAttribute("transform", `translate(${sx.toFixed(2)} ${sy.toFixed(2)}) rotate(${sRot.toFixed(2)})`);
      waves.setAttribute("transform", `translate(${(Math.sin(s * 1.4) * 14).toFixed(2)} ${(Math.cos(s * 2.1) * 2.5).toFixed(2)})`);

      // Typewriter year "1911."
      const fullYear = "1911.";
      const chars = Math.min(fullYear.length, Math.max(1, Math.floor(s / 0.24) + 1));
      yearText.textContent = fullYear.slice(0, chars);
      cursor.style.opacity = Math.floor(s * 3.5) % 2 === 0 ? "1" : "0.15";

      // Clues appear sequentially
      clue1.setAttribute("opacity", smooth(1.6, 2.1, s).toFixed(3));
      clue2.setAttribute("opacity", smooth(2.8, 3.3, s).toFixed(3));

      // Red case stamp slams down at 4.35s
      const stampP = smooth(4.35, 4.6, s);
      const stampScale = mix(1.85, 1.0, stampP);
      stamp.style.opacity = stampP.toFixed(3);
      stamp.style.transform = `rotate(-4deg) scale(${stampScale.toFixed(3)})`;

      // Subtitles
      const beat = BEATS.find((b) => s >= b.start && s < b.end) || BEATS[BEATS.length - 1];
      const prog = clamp((s - beat.start) / (beat.end - beat.start));
      subs.innerHTML = beat.words
        .map((w, i) => {
          const isRead = prog >= i / beat.words.length;
          return `<span class="noir-word ${isRead ? "is-read" : ""} ${w.key ? "is-key" : ""}">${w.text}</span>`;
        })
        .join("");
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
