const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawTricycle(ctx, x, y, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.rotate(-0.22);
  ctx.fillStyle = "#d93829";
  ctx.strokeStyle = "#111218";
  ctx.lineWidth = 3.5;

  // Wheels
  ctx.beginPath();
  ctx.arc(-28, 22, 16, 0, Math.PI * 2);
  ctx.arc(32, 22, 16, 0, Math.PI * 2);
  ctx.stroke();

  // Frame & cargo box
  ctx.fillRect(-38, -14, 48, 26);
  ctx.strokeRect(-38, -14, 48, 26);
  ctx.beginPath();
  ctx.moveTo(10, 12);
  ctx.lineTo(32, 22);
  ctx.lineTo(20, -18);
  ctx.stroke();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".fut-canvas");
  const ctx = canvas.getContext("2d");
  const copy = root.querySelector(".fut-copy");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Cream paper + diagonal Futurist rays
      ctx.fillStyle = "#faf3e0";
      ctx.fillRect(0, 0, W, H);

      const rayRot = s * 0.15;
      for (let i = 0; i < 10; i++) {
        const a0 = rayRot + (i / 10) * Math.PI * 2;
        const a1 = a0 + 0.14;
        ctx.fillStyle = i % 2 === 0 ? "rgba(217, 56, 41, 0.22)" : "rgba(242, 197, 66, 0.34)";
        ctx.beginPath();
        ctx.moveTo(220, 420);
        ctx.lineTo(220 + Math.cos(a0) * 1100, 420 + Math.sin(a0) * 1100);
        ctx.lineTo(220 + Math.cos(a1) * 1100, 420 + Math.sin(a1) * 1100);
        ctx.closePath();
        ctx.fill();
      }

      // 2. Beat 1: Blocky Espresso Machine pulling shot (0s -> 1.7s)
      const beat1Fade = 1 - smoothstep(1.5, 1.9, s);
      if (beat1Fade > 0.01) {
        ctx.save();
        ctx.globalAlpha = beat1Fade;
        ctx.fillStyle = "#111218";
        ctx.fillRect(160, 140, 170, 190);
        ctx.fillStyle = "#d93829";
        ctx.fillRect(180, 155, 130, 48);
        // Pouring espresso stream
        const pour = clamp01(s / 1.2);
        ctx.fillStyle = "#6e381b";
        ctx.fillRect(240, 210, 8, 85 * pour);
        // Demitasse cup
        ctx.fillStyle = "#faf3e0";
        ctx.strokeStyle = "#111218";
        ctx.lineWidth = 3;
        ctx.fillRect(216, 285, 56, 42);
        ctx.strokeRect(216, 285, 56, 42);
        ctx.restore();
      }

      // 3. Beat 2: Racing Tricycle with motion-echo ghosts (1.5s -> 3.4s)
      const race = clamp01((s - 1.5) / 1.7);
      if (race > 0 && race < 1) {
        for (let g = 3; g >= 0; g--) {
          const gp = Math.max(0, race - g * 0.09);
          const tx = 140 + gp * 660;
          const ty = 370 - gp * 180;
          drawTricycle(ctx, tx, ty, g === 0 ? 1 : 0.28 / g);
        }
        ctx.save();
        ctx.translate(460, 175);
        ctx.rotate(-0.2);
        ctx.fillStyle = "#d93829";
        ctx.font = "900 54px Impact, sans-serif";
        ctx.fillText("VROOM!", 0, 0);
        ctx.restore();
      }

      // 4. Beat 3: Espresso Cup Slam + CLACK! (3.2s -> 6.0s)
      const slam = smoothstep(3.2, 3.65, s);
      if (slam > 0.01) {
        const cx = 420;
        const cy = 285 - (1 - slam) * 140;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.08);
        // Cup
        ctx.fillStyle = "#faf3e0";
        ctx.strokeStyle = "#111218";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-58, -44, 116, 88, [6, 6, 36, 36]);
        ctx.fill();
        ctx.stroke();
        // Crema rim
        ctx.fillStyle = "#6e381b";
        ctx.beginPath();
        ctx.ellipse(0, -44, 54, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // CLACK!
        ctx.fillStyle = "#111218";
        ctx.font = "900 46px Impact, sans-serif";
        ctx.fillText("CLACK!", -140, -68);
        ctx.restore();
      }

      // 5. DOM Brand Lockup
      const copyIn = smoothstep(3.8, 4.6, s);
      copy.style.opacity = String(copyIn);
      copy.style.transform = `rotate(-4deg) translateY(${(1 - copyIn) * 14}px)`;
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
