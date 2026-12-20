import { mountShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};
const easeIn = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p;
};

const BEATS = [
  {
    start: 0.0,
    end: 2.0,
    words: [
      { text: "What", key: false },
      { text: "if", key: false },
      { text: "you", key: false },
      { text: "fell", key: true },
      { text: "into", key: false },
      { text: "a", key: false },
      { text: "black", key: true },
      { text: "hole?", key: true },
    ],
  },
  {
    start: 2.0,
    end: 4.1,
    words: [
      { text: "Time", key: true },
      { text: "slows", key: true },
      { text: "down", key: false },
      { text: "around", key: false },
      { text: "the", key: false },
      { text: "event", key: false },
      { text: "horizon.", key: false },
    ],
  },
  {
    start: 4.1,
    end: 6.1,
    words: [
      { text: "Gravity", key: false },
      { text: "stretches", key: true, stretch: true },
      { text: "you", key: false },
      { text: "thin", key: false },
      { text: "as", key: false },
      { text: "light.", key: true },
    ],
  },
];

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".bh-shader");
  const shader = mountShader(canvas);

  const astronaut = root.querySelector(".bh-astronaut");
  const astroLegs = root.querySelector(".bh-astro-legs");
  const astroGlow = root.querySelector(".bh-astro-glow");
  const tether = root.querySelector(".bh-tether");
  const card = root.querySelector(".bh-card");
  const cardVal = root.querySelector(".bh-card-val");
  const subs = root.querySelector(".bh-subs");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Camera push-in: black hole grows smoothly from 0.92 to 1.48 zoom
      const zoom = mix(0.92, 1.48, easeIn(0.0, 6.0, s) * 0.65 + smooth(0.0, 6.0, s) * 0.35);
      shader.render(s, zoom);

      // Astronaut drift toward core (upper-right 750,155 -> 585,245)
      const drift = smooth(0.2, 5.8, s);
      const ax = mix(752, 582, drift) + Math.sin(s * 1.9) * 5 * (1 - drift * 0.5);
      const ay = mix(152, 242, drift) + Math.cos(s * 1.4) * 6 * (1 - drift * 0.5);
      const rot = mix(-8, -36, smooth(0.8, 5.4, s)) + Math.sin(s * 2.2) * 2.5;
      const astroScale = mix(0.96, 0.72, easeIn(2.6, 5.8, s));
      astronaut.setAttribute("transform", `translate(${ax.toFixed(2)} ${ay.toFixed(2)}) rotate(${rot.toFixed(2)}) scale(${astroScale.toFixed(3)})`);

      // Spaghettification stretch after 4.0s
      const stretch = 1 + 1.45 * easeIn(3.9, 5.8, s);
      astroLegs.setAttribute("transform", `scale(1 ${stretch.toFixed(3)})`);
      astroGlow.setAttribute("opacity", String(smooth(2.6, 4.6, s) * 0.95));

      // Safety tether curving off top-right
      const tx1 = mix(ax + 40, 860, 0.5);
      const ty1 = mix(ay - 20, 80, 0.5) + Math.sin(s * 2.5) * 14;
      tether.setAttribute("d", `M ${ax.toFixed(1)} ${ay.toFixed(1)} Q ${tx1.toFixed(1)} ${ty1.toFixed(1)} 955 72`);
      tether.setAttribute("opacity", String(0.55 * (1 - smooth(4.5, 5.6, s))));

      // Clock card enters at 0.35s beside astronaut, counts down TIME x1.00 -> x0.02
      const cardIn = smooth(0.35, 0.7, s);
      const cardX = clamp(((ax - 235) / 960) * 100, 12, 62);
      const cardY = clamp(((ay - 44) / 540) * 100, 14, 52) - (1 - cardIn) * 3;
      card.style.left = `${cardX.toFixed(2)}%`;
      card.style.top = `${cardY.toFixed(2)}%`;
      card.style.opacity = cardIn.toFixed(3);

      const dilation = mix(1.0, 0.02, easeIn(2.2, 5.4, s));
      cardVal.textContent = `×${dilation.toFixed(2)}`;
      cardVal.style.color = dilation < 0.85 ? "#ff6a4d" : "#ffffff";

      // Karaoke subtitles
      const beat = BEATS.find((b) => s >= b.start && s < b.end) || BEATS[BEATS.length - 1];
      const beatProg = clamp((s - beat.start) / (beat.end - beat.start));
      const fadeOut = 1 - smooth(beat.end - 0.16, beat.end, s);
      subs.style.opacity = s < 5.95 ? fadeOut.toFixed(3) : "1";

      const count = beat.words.length;
      subs.innerHTML = beat.words
        .map((w, idx) => {
          const threshold = idx / count;
          const isRead = beatProg >= threshold;
          const classes = ["bh-word"];
          if (isRead) classes.push("is-read");
          if (w.key) classes.push("is-key");
          if (w.stretch && isRead) classes.push("is-stretched");
          const sx = w.stretch && isRead ? 1 + 0.38 * smooth(beat.start + threshold * (beat.end - beat.start), beat.end - 0.3, s) : 1;
          return `<span class="${classes.join(" ")}" style="transform:scaleX(${sx.toFixed(3)})">${w.text}</span>`;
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
