import { mountCanvas, mountShader } from "./graphics.js";

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const paint = mountCanvas(root.querySelector(".cyano-canvas"));
  const shader = mountShader(root.querySelector(".cyano-shader"));
  const sci = root.querySelector(".sci-name");
  const lines = root.querySelectorAll(".fact-line");
  const pill = root.querySelector(".channel-pill");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Hero whale choreography: sleep (0..1s) -> rise & breach (1..2.6s) -> tumble & dive back (2.6..4.4s) -> hover (4.4..6s)
      let hx = 480;
      let hy = 235 + Math.sin(t * 1.4) * 5;
      let hAngle = Math.sin(t * 0.9) * 0.04;

      if (t >= 1.0 && t < 2.6) {
        const p = smooth(1.0, 2.6, t);
        hy = 235 - Math.sin(p * Math.PI * 0.5) * 145;
        hx = 480 + Math.sin(p * Math.PI) * 28;
        hAngle = 0.15 * Math.sin(p * Math.PI);
      } else if (t >= 2.6 && t < 4.4) {
        const p = smooth(2.6, 4.4, t);
        hy = 90 + p * 145;
        hx = 480 - Math.sin(p * Math.PI) * 34;
        hAngle = Math.PI * 2 * p;
      }

      paint.render(t, { hx, hy, hAngle });
      shader.render(t);

      // Developing captions
      sci.style.opacity = String(smooth(3.4, 4.0, t));
      lines[0].style.opacity = String(smooth(3.8, 4.5, t));
      lines[1].style.opacity = String(smooth(4.3, 5.0, t));
      pill.style.opacity = String(smooth(4.8, 5.4, t));
    },
    dispose() {
      paint.dispose();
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
