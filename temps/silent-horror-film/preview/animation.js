import { createFilmGrain } from "./graphics.js";

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const grainCanvas = root.querySelector(".silent-grain");
  const grain = createFilmGrain(grainCanvas);
  const girl = root.querySelector(".silent-girl");
  const halo = root.querySelector(".silent-halo");
  const shadow = root.querySelector(".silent-shadow");
  const card = root.querySelector(".silent-card");
  const cardInner = root.querySelector(".silent-card-inner");
  const intertitle = root.querySelector(".silent-intertitle");
  const interQ = root.querySelector(".inter-q");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      grain.render(s);

      // Girl climbs stairs slowly (0.0s -> 4.0s)
      const climb = smooth(0.0, 4.0, s);
      const gx = mix(425, 488, climb);
      const gy = mix(425, 345, climb);
      girl.setAttribute("transform", `translate(${gx.toFixed(1)} ${gy.toFixed(1)})`);
      halo.setAttribute("r", (42 + Math.sin(s * 14) * 3).toFixed(1));

      // Shadow detaches and climbs ahead of her to the top door!
      const detach = smooth(1.6, 3.8, s);
      const sx = mix(gx - 40, 505, detach);
      const sy = mix(gy - 30, 260, detach);
      const sScale = mix(1.0, 1.18, detach);
      shadow.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${sScale.toFixed(2)})`);

      // Bottom caption card
      if (s < 4.15) {
        card.style.opacity = "1";
        cardInner.textContent = s < 2.1 ? "HE WENT UP TO BED..." : "BUT HIS SHADOW STAYED.";
      } else {
        card.style.opacity = "0";
      }

      // Full-screen Art Deco intertitle cut at 4.2s
      const interP = s >= 4.2 ? 1 : 0;
      intertitle.style.opacity = String(interP);
      interQ.style.opacity = smooth(5.1, 5.4, s).toFixed(3);
    },
    dispose() {
      grain.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
