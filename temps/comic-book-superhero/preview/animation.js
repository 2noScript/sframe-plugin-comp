const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const rays = root.querySelector(".comic-rays");
  const tooth = root.querySelector(".comic-tooth");
  const scared = root.querySelector(".tooth-scared");
  const happy = root.querySelector(".tooth-happy");
  const sparkles = root.querySelector(".tooth-sparkles");
  const g1 = root.querySelector(".g1");
  const g2 = root.querySelector(".g2");
  const g3 = root.querySelector(".g3");
  const hero = root.querySelector(".comic-hero");
  const sfx = root.querySelector(".comic-sfx");
  const sfxText = root.querySelector(".comic-sfx-text");
  const closing = root.querySelector(".comic-closing");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Rotating comic sunburst
      rays.setAttribute("transform", `translate(480 220) rotate(${(s * 9).toFixed(2)})`);

      // Tooth trembles when scared, bounces when saved
      const saved = smooth(3.4, 3.8, s);
      scared.setAttribute("opacity", (1 - saved).toFixed(2));
      happy.setAttribute("opacity", saved.toFixed(2));
      sparkles.setAttribute("opacity", (saved * (0.65 + 0.35 * Math.sin(s * 8))).toFixed(2));
      const shake = (1 - saved) * Math.sin(s * 36) * 4;
      const bounce = saved * Math.abs(Math.sin(s * 5)) * -10;
      tooth.setAttribute("transform", `translate(${(480 + shake).toFixed(1)} ${(315 + bounce).toFixed(1)})`);

      // Superhero toothbrush swoops in across the germs (1.6s -> 3.6s)
      const swoop = smooth(1.6, 3.6, s);
      const hx = mix(-90, 740, swoop);
      const hy = mix(110, 210, swoop) - Math.sin(swoop * Math.PI) * 70;
      const hRot = mix(24, -14, swoop);
      hero.setAttribute("transform", `translate(${hx.toFixed(1)} ${hy.toFixed(1)}) rotate(${hRot.toFixed(1)})`);

      // Germs get knocked flying off-screen
      const hit1 = smooth(2.2, 3.0, s);
      const hit2 = smooth(2.8, 3.6, s);
      const hit3 = smooth(2.5, 3.3, s);
      g1.setAttribute("transform", `translate(${mix(320, -90, hit1).toFixed(1)} ${mix(330, 120, hit1).toFixed(1)}) rotate(${(hit1 * -320).toFixed(1)})`);
      g2.setAttribute("transform", `translate(${mix(640, 1060, hit2).toFixed(1)} ${mix(326, 90, hit2).toFixed(1)}) rotate(${(hit2 * 360).toFixed(1)})`);
      g3.setAttribute("transform", `translate(${mix(610, 1040, hit3).toFixed(1)} ${mix(230, -80, hit3).toFixed(1)}) rotate(${(hit3 * 280).toFixed(1)})`);

      // Comic SFX burst ("POW!" -> "SCRUB!" -> "DING!")
      let burstP = 0;
      let bx = 310;
      let by = 240;
      if (s >= 2.1 && s < 2.8) {
        sfxText.textContent = "POW!";
        burstP = Math.sin(((s - 2.1) / 0.7) * Math.PI);
        bx = 320;
        by = 230;
      } else if (s >= 2.8 && s < 3.5) {
        sfxText.textContent = "SCRUB!";
        burstP = Math.sin(((s - 2.8) / 0.7) * Math.PI);
        bx = 625;
        by = 220;
      } else if (s >= 3.7 && s < 4.5) {
        sfxText.textContent = "DING!";
        burstP = Math.sin(((s - 3.7) / 0.8) * Math.PI);
        bx = 580;
        by = 195;
      }
      sfx.setAttribute("transform", `translate(${bx} ${by}) scale(${(burstP * 1.15).toFixed(3)})`);

      // Closing banner & CTA button
      const closeP = smooth(4.1, 4.6, s);
      closing.style.opacity = closeP.toFixed(3);
      closing.style.transform = `translate(-50%, ${mix(16, 0, closeP).toFixed(1)}px)`;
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
