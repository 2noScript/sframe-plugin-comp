import { mountShader } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".marble-shader");
  const shader = mountShader(canvas);
  const invite = root.querySelector(".marble-invite");
  const offer = root.querySelector(".marble-offer");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      shader.render(s);

      // Invitation line fades in (0.1s..0.7s), fades out (2.2s..2.7s)
      const invIn = smooth(0.05, 0.6, s);
      const invOut = 1 - smooth(2.2, 2.7, s);
      const invAlpha = invIn * invOut;
      invite.style.opacity = invAlpha.toFixed(3);
      invite.style.transform = `translate(-50%, ${mix(-42, -50, invIn).toFixed(1)}%)`;

      // Package offer + CTA fades in (2.8s..3.5s)
      const offIn = smooth(2.8, 3.5, s);
      offer.style.opacity = offIn.toFixed(3);
      offer.style.transform = `translate(-50%, ${mix(-44, -50, offIn).toFixed(1)}%)`;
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
