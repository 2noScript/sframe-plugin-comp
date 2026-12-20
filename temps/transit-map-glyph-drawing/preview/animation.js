const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smooth = (a, b, t) => {
  const p = clamp01((t - a) / (b - a));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const cam = root.querySelector(".map-camera");
  const bike = root.querySelector(".bike-cursor");
  const sign = root.querySelector("[data-sign]");
  const lines = [
    { el: root.querySelector(".line-red"), len: 420, a: 0.2, b: 1.5 },
    { el: root.querySelector(".line-orange"), len: 260, a: 1.5, b: 2.2 },
    { el: root.querySelector(".line-green"), len: 260, a: 2.2, b: 2.9 },
    { el: root.querySelector(".line-blue"), len: 220, a: 2.9, b: 3.5 },
    { el: root.querySelector(".line-yellow"), len: 240, a: 3.5, b: 4.1 },
  ];

  // Waypoints along the "6" stroke
  const pts = [
    [590, 105], [430, 105], [365, 170], [365, 250],
    [365, 375], [430, 425], [565, 425], [615, 375],
    [615, 280], [565, 235], [420, 235], [365, 250],
  ];

  const sampleBike = (p) => {
    const segs = pts.length - 1;
    const f = clamp01(p) * segs;
    const i = Math.min(segs - 1, Math.floor(f));
    const u = f - i;
    return [
      pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u,
      pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u,
    ];
  };

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      for (const l of lines) {
        const p = smooth(l.a, l.b, t);
        l.el.setAttribute("stroke-dashoffset", String(l.len * (1 - p)));
      }

      const [bx, by] = sampleBike(clamp01((t - 0.2) / 3.9));
      bike.setAttribute("transform", `translate(${bx} ${by})`);

      // Camera starts close-up following bike, then pulls out to wide top-down
      const wide = smooth(1.8, 3.6, t);
      const scale = 1.65 - 0.65 * wide;
      const cx = (1 - wide) * (480 - bx) * 0.45;
      const cy = (1 - wide) * (270 - by) * 0.45;
      cam.setAttribute("transform", `translate(${480 + cx} ${270 + cy}) scale(${scale}) translate(-480 -270)`);

      const sp = smooth(4.1, 4.7, t);
      sign.style.transform = `translate(-50%, ${150 * (1 - sp)}px)`;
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
