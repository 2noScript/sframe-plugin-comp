const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".chicha-canvas");
  const ctx = canvas.getContext("2d");
  const band = root.querySelector(".chicha-band");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Weathered brick wall
      ctx.fillStyle = "#4d241a";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#33160f";
      ctx.lineWidth = 2;
      for (let row = 0; row < 12; row++) {
        const y = row * 48;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
        const off = (row % 2) * 44;
        for (let x = off; x < W; x += 88) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + 48);
          ctx.stroke();
        }
      }

      // 2. Main Chicha Poster slams onto wall (0s -> 0.7s)
      const slam1 = smoothstep(0, 0.55, s);
      const scale1 = 1.24 - slam1 * 0.24;
      const beat = Math.abs(Math.sin(s * 7.5)) * 0.04;

      ctx.save();
      ctx.translate(410, 248);
      ctx.rotate(-0.03);
      ctx.scale(scale1, scale1);

      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 24;
      ctx.fillStyle = "#0a090f";
      ctx.fillRect(-310, -195, 620, 390);
      ctx.shadowBlur = 0;

      // Neon border
      ctx.strokeStyle = "#00e5ff";
      ctx.lineWidth = 6;
      ctx.strokeRect(-298, -183, 596, 366);

      // Rainbow gradient block typography
      const grad = ctx.createLinearGradient(-260, -100, 260, 120);
      const shift = (s * 0.25) % 1;
      grad.addColorStop(0, "#ff2a85");
      grad.addColorStop(0.35, "#ffe600");
      grad.addColorStop(0.7, "#38ff7a");
      grad.addColorStop(1, "#00e5ff");

      ctx.save();
      ctx.scale(1 + beat, 1 + beat);
      ctx.textAlign = "center";
      ctx.fillStyle = "#ffe600";
      ctx.font = "900 32px Impact, Arial Black, sans-serif";
      ctx.fillText("★ TONIGHT! LIVE IN CONCERT ★", 0, -96);

      ctx.fillStyle = grad;
      ctx.shadowColor = "rgba(255, 42, 133, 0.55)";
      ctx.shadowBlur = 14 + shift * 4;
      ctx.font = "900 84px Impact, Arial Black, sans-serif";
      ctx.fillText("CUMBIA", 0, -4);
      ctx.fillText("ELECTRICA", 0, 86);
      ctx.restore();

      ctx.restore();

      // 3. Second angled neon poster slaps in on right (2.5s -> 3.2s)
      const slam2 = smoothstep(2.5, 3.1, s);
      if (slam2 > 0.01) {
        ctx.save();
        ctx.globalAlpha = slam2;
        ctx.translate(770, 235);
        ctx.rotate(0.09);
        ctx.scale(1.2 - slam2 * 0.2, 1.2 - slam2 * 0.2);
        ctx.fillStyle = "#0a090f";
        ctx.fillRect(-120, -155, 240, 310);
        ctx.strokeStyle = "#ff2a85";
        ctx.lineWidth = 6;
        ctx.strokeRect(-110, -145, 220, 290);
        ctx.fillStyle = "#38ff7a";
        ctx.textAlign = "center";
        ctx.font = "900 44px Impact, sans-serif";
        ctx.fillText("ALL", 0, -35);
        ctx.fillStyle = "#ffe600";
        ctx.fillText("NIGHT", 0, 22);
        ctx.fillStyle = "#00e5ff";
        ctx.fillText("LONG!", 0, 78);
        ctx.restore();
      }

      // 4. DOM Electric-Yellow Info Band
      const bandIn = smoothstep(3.8, 4.6, s);
      band.style.opacity = String(bandIn);
      band.style.transform = `translateY(${(1 - bandIn) * 16}px)`;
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
