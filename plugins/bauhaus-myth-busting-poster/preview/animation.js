const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const logo = root.querySelector("[data-logo]");
  const mythGroup = root.querySelector("[data-myth-group]");
  const slash = root.querySelector("[data-slash]");
  const shardsGroup = root.querySelector("[data-shards]");
  const factHouse = root.querySelector("[data-fact-house]");
  const badgeMyth = root.querySelector("[data-badge-myth]");
  const badgeFact = root.querySelector("[data-badge-fact]");
  const cta = root.querySelector("[data-cta]");

  const shards = [];
  if (shardsGroup && shardsGroup.childElementCount === 0) {
    const ns = "http://www.w3.org/2000/svg";
    const colors = ["#111111", "#DC2626", "#FACC15", "#1D4ED8"];
    for (let i = 0; i < 16; i++) {
      const p = document.createElementNS(ns, "polygon");
      const sz = 14 + hash(i * 3.3) * 20;
      p.setAttribute("points", `0,0 ${sz},${sz * 0.4} ${sz * 0.3},${sz}`);
      p.setAttribute("fill", colors[i % colors.length]);
      shardsGroup.appendChild(p);
      shards.push({
        el: p,
        angle: hash(i * 7.1) * Math.PI * 2,
        speed: 140 + hash(i * 11.3) * 220,
        spin: (hash(i * 5.7) - 0.5) * 360,
      });
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Continuous rotating Bauhaus corner emblem
      if (logo) {
        logo.setAttribute("transform", `translate(820 48) rotate(${(t * 75).toFixed(1)})`);
      }

      const shattered = t >= 1.9;
      if (mythGroup) {
        const s = easeOut(clamp(t / 0.45));
        mythGroup.setAttribute("opacity", shattered ? "0" : String(s));
        mythGroup.setAttribute("transform", `translate(480 270) scale(${(0.75 + s * 0.25).toFixed(3)}) translate(-480 -270)`);
      }

      // Diagonal black slash at 1.8s -> 2.3s
      if (slash) {
        const sp = clamp((t - 1.8) / 0.45);
        slash.setAttribute("opacity", sp > 0 && sp < 1 ? "1" : "0");
      }

      // Flying geometric fragments (1.9s -> 2.9s)
      const fragP = clamp((t - 1.9) / 0.9);
      for (const sh of shards) {
        if (fragP <= 0 || fragP >= 1) {
          sh.el.setAttribute("opacity", "0");
        } else {
          const x = 480 + Math.cos(sh.angle) * sh.speed * fragP;
          const y = 270 + Math.sin(sh.angle) * sh.speed * fragP;
          sh.el.setAttribute("opacity", String(1 - fragP));
          sh.el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(sh.spin * fragP).toFixed(1)})`);
        }
      }

      // Fact house snaps together from 2.6s
      if (factHouse) {
        const hp = easeOut(clamp((t - 2.6) / 0.55));
        factHouse.setAttribute("opacity", hp > 0 ? "1" : "0");
        factHouse.setAttribute("transform", `translate(480 ${(280 + (1 - hp) * 60).toFixed(1)}) scale(${(0.8 + hp * 0.2).toFixed(3)})`);
      }

      if (badgeMyth) badgeMyth.setAttribute("opacity", shattered ? "0" : "1");
      if (badgeFact) badgeFact.setAttribute("opacity", t >= 2.5 ? "1" : "0");
      if (cta) cta.style.opacity = String(easeOut(clamp((t - 3.6) / 0.4)));
    },
    dispose() {
      // Pure SVG/DOM stateless render
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
