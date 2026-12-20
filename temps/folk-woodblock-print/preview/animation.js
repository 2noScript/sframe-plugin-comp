import { createWoodblockRenderer } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".ukiyo-canvas");
  const renderer = createWoodblockRenderer(canvas);
  const wave = root.querySelector(".ukiyo-wave");
  const dragon = root.querySelector(".ukiyo-dragon");
  const boat = root.querySelector(".ukiyo-boat");
  const text = root.querySelector(".ukiyo-text");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const sunset = smooth(3.4, 5.4, s);
      renderer.render(sunset, s);

      // Wave rises (0.2s -> 2.4s), then gives way to dragon (2.4s -> 3.4s)
      const waveIn = smooth(0.1, 2.0, s);
      const waveOut = 1 - smooth(2.6, 3.4, s);
      wave.setAttribute("opacity", waveOut.toFixed(3));
      wave.setAttribute("transform", `translate(${mix(210, 275, waveIn).toFixed(1)} ${mix(355, 315, waveIn).toFixed(1)}) scale(${mix(0.75, 1.08, waveIn).toFixed(3)})`);

      // Sea dragon rises from the foam (2.1s -> 5.0s)
      const drIn = smooth(2.1, 3.1, s);
      const drDive = 1 - smooth(4.7, 5.7, s);
      const drY = mix(330, 240, drIn) + Math.sin(s * 3.0) * 8;
      dragon.setAttribute("opacity", (drIn * drDive).toFixed(3));
      dragon.setAttribute("transform", `translate(${mix(470, 535, smooth(2.1, 5.5, s)).toFixed(1)} ${drY.toFixed(1)})`);

      // Boat pitches on the swell
      const bx = mix(565, 610, smooth(0.5, 5.5, s));
      const by = 368 + Math.sin(s * 2.4) * 11 - smooth(2.6, 3.8, s) * (1 - smooth(3.8, 5.0, s)) * 34;
      const bRot = Math.sin(s * 2.4 - 0.5) * 6;
      boat.setAttribute("transform", `translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${bRot.toFixed(2)})`);

      // Two contrasting captions
      if (s < 3.0) {
        text.innerHTML = `The wind took the <span class="ukiyo-red">net…</span>`;
      } else {
        text.innerHTML = `…and a <span class="ukiyo-red">dragon</span> brought it home.`;
      }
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
