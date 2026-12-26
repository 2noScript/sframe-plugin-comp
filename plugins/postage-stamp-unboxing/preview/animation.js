const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const left = root.querySelector(".stamp-left");
  const right = root.querySelector(".stamp-right");
  const postmark = root.querySelector(".red-postmark");
  const oval = root.querySelector(".oval-stamp");
  const title = root.querySelector("[data-title]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Stamp tears in half along perforation (1.4s - 2.6s)
      const tear = smooth(1.4, 2.6, t);
      left.setAttribute("transform", `translate(${-tear * 36} ${-tear * 8}) rotate(${-tear * 6})`);
      right.setAttribute("transform", `translate(${tear * 36} ${tear * 8}) rotate(${tear * 6})`);

      // Red postmark slams down (3.1s - 3.5s)
      const pm = smooth(3.1, 3.5, t);
      postmark.setAttribute("opacity", pm > 0.02 ? "1" : "0");
      postmark.setAttribute("transform", `translate(500 285) scale(${pm > 0 ? 1.4 - 0.4 * pm : 0})`);

      // Oval OPENED stamp + title card (4.1s - 4.7s)
      const ov = smooth(4.1, 4.5, t);
      oval.setAttribute("opacity", ov > 0.02 ? "1" : "0");
      oval.setAttribute("transform", `translate(790 365) rotate(6) scale(${ov > 0 ? 1.3 - 0.3 * ov : 0})`);

      title.style.opacity = String(smooth(4.3, 4.8, t));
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
