const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawTorch(ctx, x, y, s) {
  const flick = Math.sin(s * 16 + x) * 4;
  const glow = ctx.createRadialGradient(x, y - 16, 6, x, y - 16, 175 + flick * 3);
  glow.addColorStop(0, "rgba(255, 190, 90, 0.52)");
  glow.addColorStop(1, "rgba(255, 140, 40, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 190, y - 200, 380, 380);

  ctx.fillStyle = "#5c3820";
  ctx.fillRect(x - 5, y, 10, 56);
  ctx.fillStyle = "#ff9e3d";
  ctx.beginPath();
  ctx.moveTo(x - 10, y);
  ctx.quadraticCurveTo(x + flick, y - 34, x + 10, y);
  ctx.fill();
}

function drawBaker(ctx, x, y, armAngle) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#2b1e14";
  ctx.lineWidth = 2.5;

  // Profile legs
  ctx.fillStyle = "#b85a3a";
  ctx.fillRect(-14, 34, 10, 46);
  ctx.fillRect(6, 34, 10, 46);

  // Lapis kilt
  ctx.fillStyle = "#1f4e8c";
  ctx.beginPath();
  ctx.moveTo(-18, 6);
  ctx.lineTo(18, 6);
  ctx.lineTo(22, 42);
  ctx.lineTo(-18, 42);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Torso & head
  ctx.fillStyle = "#b85a3a";
  ctx.fillRect(-14, -34, 28, 40);
  ctx.strokeRect(-14, -34, 28, 40);

  ctx.beginPath();
  ctx.arc(2, -52, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Black wig
  ctx.fillStyle = "#1e1916";
  ctx.beginPath();
  ctx.arc(0, -56, 17, Math.PI * 0.85, Math.PI * 2.1);
  ctx.lineTo(-14, -40);
  ctx.closePath();
  ctx.fill();

  // Animated arm
  ctx.save();
  ctx.translate(8, -24);
  ctx.rotate(armAngle);
  ctx.fillStyle = "#b85a3a";
  ctx.fillRect(0, -5, 34, 9);
  ctx.strokeRect(0, -5, 34, 9);
  ctx.restore();

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".egypt-canvas");
  const ctx = canvas.getContext("2d");
  const cartouche = root.querySelector(".egypt-cartouche");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Limestone tomb wall
      ctx.fillStyle = "#d9b98c";
      ctx.fillRect(0, 0, W, H);

      // Register bands top & bottom
      ctx.fillStyle = "#1f4e8c";
      ctx.fillRect(0, 36, W, 14);
      ctx.fillRect(0, 410, W, 14);
      ctx.fillStyle = "#c93829";
      ctx.fillRect(0, 52, W, 6);
      ctx.fillRect(0, 402, W, 6);

      // 2. Flickering Torches
      drawTorch(ctx, 88, 175, s);
      drawTorch(ctx, 872, 175, s + 0.9);

      // 3. Three Profile Bakers
      const work = Math.sin(s * 5.5) * 0.28;
      const pointAlarm = smoothstep(2.6, 3.2, s);

      drawBaker(ctx, 210, 320, 0.35 + work); // Milling
      drawBaker(ctx, 410, 320, 0.25 - work); // Kneading
      drawBaker(ctx, 600, 320, 0.2 - pointAlarm * 0.75); // Baking / pointing at cat

      // Clay bread oven + golden loaves
      ctx.fillStyle = "#9e482b";
      ctx.strokeStyle = "#2b1e14";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(685, 400, 46, Math.PI, 0);
      ctx.fill();
      ctx.stroke();

      // 4. Striped Egyptian Cat stealing loaf (2.2s -> 3.8s)
      const catSneak = smoothstep(2.1, 3.4, s);
      const catX = 835 - catSneak * 95;
      const catY = 376;
      ctx.save();
      ctx.translate(catX, catY);
      ctx.fillStyle = "#d99a38";
      ctx.strokeStyle = "#2b1e14";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-22, -12, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Ears
      ctx.beginPath();
      ctx.moveTo(-28, -20);
      ctx.lineTo(-26, -32);
      ctx.lineTo(-18, -22);
      ctx.fill();
      ctx.stroke();

      // Golden loaf in mouth
      ctx.fillStyle = "#f2c542";
      ctx.beginPath();
      ctx.ellipse(-36, -6, 12, 7, 0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Torchlight edge vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.45, 220, W * 0.5, H * 0.5, 560);
      vig.addColorStop(0, "rgba(43, 30, 20, 0)");
      vig.addColorStop(1, "rgba(28, 16, 8, 0.62)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // 5. DOM Royal Cartouche
      const cartIn = smoothstep(3.8, 4.7, s);
      cartouche.style.opacity = String(cartIn);
      cartouche.style.transform = `translate(-50%, ${(1 - cartIn) * 14}px)`;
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
