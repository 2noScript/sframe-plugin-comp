const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const stickers = Array.from(root.querySelectorAll(".sticker"));
  const headline = root.querySelector(".headline-card");
  if (!canvas || !headline) throw new Error("Missing Sticker Bomb elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      ctx.clearRect(0, 0, W, H);
      // Wooden desk background
      const desk = ctx.createLinearGradient(0, 0, 0, H);
      desk.addColorStop(0, "#8a5f3e");
      desk.addColorStop(1, "#5e3f28");
      ctx.fillStyle = desk;
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(40, 22, 10, 0.08)";
      ctx.lineWidth = 2;
      for (let x = 18; x < W; x += 26) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + 6, H); ctx.stroke();
      }

      // Laptop lid with drop shadow & diagonal sheen
      ctx.save();
      ctx.shadowColor = "rgba(0, 0, 0, 0.55)";
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 14;
      const lid = ctx.createRadialGradient(W * 0.45, H * 0.4, 30, W * 0.5, H * 0.5, 480);
      lid.addColorStop(0, "#5d6168");
      lid.addColorStop(0.6, "#3f4248");
      lid.addColorStop(1, "#2b2d31");
      ctx.fillStyle = lid;
      ctx.beginPath();
      ctx.roundRect(76, 36, W - 152, H - 72, 28);
      ctx.fill();
      ctx.restore();

      // Lid inner rim + sheen
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(84, 44, W - 168, H - 88, 22);
      ctx.stroke();

      // Stickers slap onto the lid sequentially
      for (const s of stickers) {
        const start = Number(s.getAttribute("data-t"));
        const p = easeOutBack((t - start) / 0.32);
        s.style.opacity = String(clamp01((t - start) / 0.12));
        const baseRot = s.classList.contains("s-yellow") ? -10 : s.classList.contains("s-blue") ? 4 : s.classList.contains("s-pink") ? 11 : s.classList.contains("s-purple") ? -6 : 7;
        s.style.transform = `rotate(${baseRot}deg) scale(${1.55 - 0.55 * p})`;
      }

      // Headline card slams in
      const hlStart = Number(headline.getAttribute("data-t"));
      const hp = easeOutBack((t - hlStart) / 0.38);
      headline.style.opacity = String(clamp01((t - hlStart) / 0.15));
      headline.style.transform = `translate(-50%, -50%) rotate(-3deg) scale(${1.4 - 0.4 * hp})`;

      // Speed streaks when headline lands
      if (t >= hlStart && t < hlStart + 0.55) {
        const sp = 1 - (t - hlStart) / 0.55;
        ctx.save();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.85 * sp})`;
        ctx.lineWidth = 5;
        ctx.lineCap = "round";
        for (const [x1, y1, x2, y2] of [[125, 220, 165, 240], [835, 210, 795, 232], [140, 330, 180, 315], [820, 335, 780, 318]]) {
          ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
        }
        ctx.restore();
      }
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
