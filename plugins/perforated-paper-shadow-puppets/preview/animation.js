const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 259.831 + 19.35) * 56168.31;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const hero = root.querySelector("[data-puppet-hero]");
  const heroArm = root.querySelector("[data-hero-arm]");
  const bird = root.querySelector("[data-puppet-bird]");
  const rays = root.querySelector("[data-lamp-rays]");
  const audienceGroup = root.querySelector("[data-audience]");
  const canvas = root.querySelector(".template-painted-layer");
  const ctx = canvas?.getContext("2d");

  // Populate foreground audience silhouettes deterministically
  const heads = [];
  if (audienceGroup && audienceGroup.childElementCount === 0) {
    const ns = "http://www.w3.org/2000/svg";
    for (let i = 0; i < 16; i++) {
      const cx = 30 + i * 60 + (i % 2 === 0 ? 4 : -4);
      const cy = 492 + (i % 3) * 6;
      const g = document.createElementNS(ns, "g");
      const head = document.createElementNS(ns, "circle");
      head.setAttribute("cx", String(cx));
      head.setAttribute("cy", String(cy));
      head.setAttribute("r", String(22 + (i % 2) * 3));
      const shoulders = document.createElementNS(ns, "rect");
      shoulders.setAttribute("x", String(cx - 26));
      shoulders.setAttribute("y", String(cy + 12));
      shoulders.setAttribute("width", "52");
      shoulders.setAttribute("height", "55");
      shoulders.setAttribute("rx", "12");
      g.append(head, shoulders);
      audienceGroup.appendChild(g);
      heads.push({ g, phase: i * 0.7 });
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Hero puppet glides across the amber screen with gentle bounce
      const heroProgress = easeInOut(clamp((t - 0.3) / 4.4));
      const hx = 240 + heroProgress * 310;
      const hy = 278 + Math.sin(t * 2.8) * 14;
      const hTilt = Math.sin(t * 2.1) * 4;
      if (hero) {
        hero.setAttribute("transform", `translate(${hx.toFixed(2)} ${hy.toFixed(2)}) rotate(${hTilt.toFixed(2)})`);
      }
      if (heroArm) {
        const armAngle = Math.sin(t * 5.2) * 18 - 8;
        heroArm.setAttribute("transform", `rotate(${armAngle.toFixed(2)} 46 -22)`);
      }

      // Bird puppet swoops and flaps
      const bx = 660 - easeInOut(clamp((t - 0.6) / 4.8)) * 220;
      const by = 175 + Math.cos(t * 2.4) * 22;
      const bTilt = Math.sin(t * 4.5) * 14;
      if (bird) {
        bird.setAttribute("transform", `translate(${bx.toFixed(2)} ${by.toFixed(2)}) rotate(${bTilt.toFixed(2)})`);
      }

      // Oil lamp flicker on rays
      if (rays) {
        const flicker = 0.2 + Math.sin(t * 7.3) * 0.04 + Math.cos(t * 11.1) * 0.025;
        rays.setAttribute("opacity", flicker.toFixed(3));
      }

      // Audience subtle head bob
      for (const h of heads) {
        const dy = Math.sin(t * 1.9 + h.phase) * 2.5;
        h.g.setAttribute("transform", `translate(0 ${dy.toFixed(2)})`);
      }

      // Canvas 2D: floating amber dust motes & subtle vintage film grain
      if (ctx && canvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Floating dust motes in backlit beam
        for (let i = 0; i < 36; i++) {
          const mx = (hash(i * 3.7) * 760 + 100 + Math.sin(t * 0.9 + i) * 18);
          const my = ((hash(i * 9.1) * 380 + 50 - t * (12 + hash(i) * 16)) % 390 + 390) % 390 + 40;
          const r = 1.1 + hash(i * 5.3) * 1.8;
          ctx.fillStyle = "#fff1b8";
          ctx.globalAlpha = 0.22 + Math.sin(t * 2.5 + i) * 0.12;
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle 12fps screen grain
        const frame = Math.floor(t * 12);
        ctx.fillStyle = "#edac68";
        for (let i = 0; i < 90; i++) {
          const gx = hash(i + frame * 305) * 960;
          const gy = hash(i * 3 + frame + 8) * 540;
          ctx.globalAlpha = 0.08 + hash(i + 62) * 0.14;
          ctx.fillRect(gx, gy, 1.4, 1.4);
        }
        ctx.globalAlpha = 1;
      }
    },
    dispose() {
      // Deterministic DOM/Canvas2D cleanup
      if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
