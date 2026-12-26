const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const tree = root.querySelector(".seed-tree");
  const house = root.querySelector(".seed-house");
  const houseGlow = root.querySelector(".house-glow");
  const key = root.querySelector(".seed-key");
  const bars = Array.from(root.querySelectorAll(".r-bar"));
  const rateVal = root.querySelector(".rate-val");
  const payCard = root.querySelector(".pay-card");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Tree grows (0.1s -> 2.1s), then shrinks out as house pops (2.1s -> 2.8s)
      const treeGrow = smooth(0.1, 2.0, s);
      const treeOut = 1 - smooth(2.1, 2.6, s);
      const treeScale = mix(0.25, 1.0, treeGrow) * treeOut;
      tree.setAttribute("transform", `translate(305 436) scale(${treeScale.toFixed(3)})`);

      // House pops in at 2.3s -> 3.0s
      const houseP = smooth(2.3, 3.0, s);
      const houseScale = houseP * (1 + Math.sin(houseP * Math.PI) * 0.12);
      house.setAttribute("opacity", houseP.toFixed(3));
      house.setAttribute("transform", `translate(305 436) scale(${houseScale.toFixed(3)})`);
      houseGlow.setAttribute("opacity", smooth(3.0, 3.6, s).toFixed(3));

      // Golden key arcs from doorway to couple (3.2s -> 4.3s)
      const keyP = smooth(3.2, 4.3, s);
      const kx = mix(305, 196, keyP);
      const ky = mix(390, 368, keyP) - Math.sin(keyP * Math.PI) * 58;
      key.setAttribute("opacity", keyP > 0.02 ? "1" : "0");
      key.setAttribute("transform", `translate(${kx.toFixed(1)} ${ky.toFixed(1)}) rotate(${mix(-25, 0, keyP).toFixed(1)}) scale(${smooth(3.2, 3.5, s).toFixed(2)})`);

      // Fintech bars step in sequentially (0.3s -> 3.4s)
      bars.forEach((b, i) => {
        const bp = smooth(0.3 + i * 0.42, 0.65 + i * 0.42, s);
        b.style.transform = `scaleY(${bp.toFixed(3)})`;
      });
      const rate = mix(9.5, 8.0, smooth(0.4, 3.4, s));
      rateVal.textContent = `${rate.toFixed(1)}%`;

      // Payment card emphasis
      const payP = smooth(3.4, 4.0, s);
      payCard.style.opacity = (0.45 + 0.55 * payP).toFixed(3);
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
