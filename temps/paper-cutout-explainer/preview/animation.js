const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const clock = root.querySelector(".cutout-clock");
  const thought = root.querySelector(".cutout-thought");
  const note = root.querySelector(".cutout-note");
  const stamp = root.querySelector(".cutout-stamp");
  const tip = root.querySelector(".cutout-tip");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Clock pops & rings
      const clockP = smooth(0.4, 0.85, s);
      const clockShake = s > 0.85 && s < 2.4 ? Math.sin(s * 28) * 4 : 0;
      clock.setAttribute("transform", `translate(178 308) rotate(${clockShake.toFixed(1)}) scale(${clockP.toFixed(3)})`);

      // Thought bubble pops
      const thP = smooth(1.2, 1.65, s);
      const thScale = thP * (1 + Math.sin(thP * Math.PI) * 0.14);
      thought.setAttribute("transform", `translate(338 ${(156 + Math.sin(s * 2.5) * 4).toFixed(1)}) scale(${thScale.toFixed(3)})`);

      // Stamp slams down at 2.4s
      const stP = smooth(2.4, 2.7, s);
      stamp.style.opacity = stP.toFixed(3);
      stamp.style.transform = `rotate(-4deg) scale(${mix(1.75, 1.0, stP).toFixed(3)})`;

      // Handwritten explanation fades in
      note.setAttribute("opacity", smooth(3.1, 3.6, s).toFixed(3));

      // Yellow TIP card slides up
      const tipP = smooth(4.0, 4.5, s);
      tip.style.opacity = tipP.toFixed(3);
      tip.style.transform = `rotate(1.5deg) translateY(${mix(18, 0, tipP).toFixed(1)}px)`;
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
