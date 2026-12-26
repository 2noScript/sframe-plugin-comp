const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const page = root.querySelector(".page-shake");
  const revTitle = root.querySelector(".rev-title");
  const revL1 = root.querySelector(".rev-l1");
  const revL2 = root.querySelector(".rev-l2");
  const revL3 = root.querySelector(".rev-l3");
  const revComment = root.querySelector(".rev-comment");
  const stamp = root.querySelector(".score-stamp");
  const doodleBody = root.querySelector(".doodle-body");
  const doodleShadow = root.querySelector(".doodle-shadow");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Handwritten strokes sweep left->right
      revTitle.setAttribute("width", String(580 * smooth(0.3, 1.3, t)));
      revL1.setAttribute("width", String(420 * smooth(1.4, 2.0, t)));
      revL2.setAttribute("width", String(420 * smooth(2.0, 2.6, t)));
      revL3.setAttribute("width", String(420 * smooth(2.6, 3.2, t)));
      revComment.setAttribute("width", String(320 * smooth(4.0, 4.6, t)));

      // Red "10 POINTS" stamp slams down at 3.5s with brief 6px shake
      const sp = smooth(3.4, 3.75, t);
      stamp.setAttribute("opacity", sp > 0.02 ? "1" : "0");
      stamp.setAttribute("transform", `translate(745 215) rotate(-8) scale(${sp > 0 ? 1.5 - 0.5 * sp : 0})`);

      const shakeP = t >= 3.7 && t <= 3.92 ? Math.sin((t - 3.7) * 65) * 5 : 0;
      page.setAttribute("transform", `translate(${shakeP} ${shakeP * 0.5})`);

      // Doodle pops off the page at 4.1s and bobs gently
      const pop = smooth(4.1, 4.6, t);
      const bob = pop > 0.5 ? Math.sin(t * 7) * 6 : 0;
      doodleBody.setAttribute("transform", `translate(0 ${-36 * pop + bob}) rotate(${-7 * pop})`);
      doodleShadow.setAttribute("opacity", String(0.28 * pop));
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
