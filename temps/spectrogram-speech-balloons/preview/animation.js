const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

function drawBalloon(ctx, x, y, w, h, text, scale, tailX, tailY) {
  if (scale <= 0.01) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = "#fff6d8";
  ctx.strokeStyle = "#12061f";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  if (tailX !== undefined) {
    ctx.beginPath();
    ctx.moveTo(-18, h * 0.44);
    ctx.lineTo(tailX - x, tailY - y);
    ctx.lineTo(8, h * 0.48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Syllable spectral streaks inside balloon
  ctx.fillStyle = "rgba(255, 154, 46, 0.24)";
  for (let i = -6; i <= 6; i++) {
    const sh = 12 + hash(i * 19 + x) * 26;
    ctx.fillRect(i * 14 - 3, -sh * 0.5, 6, sh);
  }

  ctx.fillStyle = "#12061f";
  ctx.font = `800 ${w > 300 ? 28 : 18}px 'Baloo 2', system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 2);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const timePill = root.querySelector(".time-pill");
  if (!canvas || !timePill) throw new Error("Missing Spectrogram elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      timePill.textContent = `${t.toFixed(1)} s`;

      ctx.clearRect(0, 0, W, H);
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#12061f");
      bg.addColorStop(1, "#2a0b3d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Spectrogram wave bands
      const bandColors = ["rgba(122,42,110,0.45)", "rgba(255,154,46,0.55)", "rgba(184,160,96,0.38)"];
      for (let b = 0; b < 8; b++) {
        ctx.strokeStyle = bandColors[b % bandColors.length];
        ctx.lineWidth = 18;
        ctx.beginPath();
        for (let x = 70; x <= W; x += 24) {
          const y = 90 + b * 52 + Math.sin(x * 0.015 + t * 2.2 + b) * 14;
          if (x === 70) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Vertical dashed timeline
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.35)";
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 6]);
      ctx.beginPath(); ctx.moveTo(W * 0.5, 20); ctx.lineTo(W * 0.5, H - 34); ctx.stroke();
      ctx.restore();

      // Main balloon + frequency ruler
      const b1 = easeOutBack((t - 0.3) / 0.45);
      const suck = t >= 3.2 ? easeOut((t - 3.2) / 0.6) : 0;
      drawBalloon(ctx, 480, 128, 460 * (1 - suck * 0.5), 96 * (1 - suck * 0.5), "SAY ONE WORD LOUDER", b1 * (1 - suck), 270, 210);

      ctx.fillStyle = "#ffd25a";
      ctx.beginPath(); ctx.arc(215, 232, 9, 0, Math.PI * 2); ctx.fill();

      // Side reaction balloons
      drawBalloon(ctx, 210, 415, 190 * (1 - suck * 0.4), 68 * (1 - suck * 0.4), "WAIT!", easeOutBack((t - 1.1) / 0.4) * (1 - suck));
      drawBalloon(ctx, 750, 415, 190 * (1 - suck * 0.4), 68 * (1 - suck * 0.4), "WHOA!", easeOutBack((t - 1.5) / 0.4) * (1 - suck));

      // Explosion rays + giant keyword
      if (t >= 3.4) {
        const kp = easeOutBack((t - 3.4) / 0.45);
        ctx.save();
        ctx.translate(480, 300);
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          ctx.strokeStyle = i % 2 === 0 ? "rgba(255, 154, 46, 0.65)" : "rgba(255, 210, 90, 0.55)";
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
          ctx.lineTo(Math.cos(a) * (240 * kp), Math.sin(a) * (170 * kp));
          ctx.stroke();
        }
        ctx.scale(kp, kp);
        ctx.transform(1, 0, -0.14, 1, 0, 0);
        ctx.font = "900 96px 'Bangers', Impact, system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.lineWidth = 10;
        ctx.strokeStyle = "#12061f";
        ctx.strokeText("BOOM!", 0, 0);
        ctx.fillStyle = "#fff6d8";
        ctx.fillText("BOOM!", 0, 0);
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
