const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function seeded(i) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawAlebrije(ctx, x, y, colorMix, wingFlap, awake) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = "#0d1120";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";

  // Wings
  const flap = Math.sin(wingFlap) * 0.45;
  ctx.save();
  ctx.translate(4, -10);
  ctx.rotate(-0.3 + flap);
  ctx.fillStyle = colorMix > 0.5 ? "#38d6ff" : "#7a6856";
  ctx.beginPath();
  ctx.ellipse(22, -16, 28, 13, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();

  // Body
  ctx.fillStyle = colorMix > 0.5 ? "#ff4fa3" : "#8d7b68";
  ctx.beginPath();
  ctx.ellipse(0, 0, 28, 18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Head & ears
  ctx.beginPath();
  ctx.arc(-22, -12, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = colorMix > 0.5 ? "#ffd24c" : "#7a6856";
  ctx.beginPath();
  ctx.moveTo(-30, -24);
  ctx.lineTo(-26, -42);
  ctx.lineTo(-16, -26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Eye (closed vs awake)
  if (awake) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-26, -14, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#0d1120";
    ctx.beginPath();
    ctx.arc(-27, -14, 2.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(-30, -13);
    ctx.lineTo(-22, -13);
    ctx.stroke();
  }

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".moon-canvas");
  const ctx = canvas.getContext("2d");
  const words = Array.from(root.querySelectorAll(".moon-caption span"));

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Midnight indigo sky & stars
      ctx.fillStyle = "#141d3d";
      ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < 24; i++) {
        ctx.fillStyle = `rgba(255, 244, 196, ${0.4 + 0.5 * Math.sin(s * 2 + i)})`;
        ctx.beginPath();
        ctx.arc(seeded(i * 3 + 1) * W, seeded(i * 3 + 2) * 260, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Luminous Full Moon
      const glow = ctx.createRadialGradient(210, 125, 30, 210, 125, 165);
      glow.addColorStop(0, "rgba(255, 244, 196, 0.48)");
      glow.addColorStop(1, "rgba(20, 29, 61, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      ctx.fillStyle = "#fff4c4";
      ctx.strokeStyle = "#0d1120";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(210, 125, 58, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // 3. Sleeping Town Rooftops
      const houses = [
        [60, 340, 110, 120],
        [180, 315, 130, 145],
        [330, 350, 115, 110],
        [465, 325, 125, 135],
        [610, 345, 110, 115],
      ];
      for (const [hx, hy, hw, hh] of houses) {
        ctx.fillStyle = "#22305c";
        ctx.strokeStyle = "#0d1120";
        ctx.lineWidth = 3.5;
        ctx.fillRect(hx, hy, hw, hh);
        ctx.strokeRect(hx, hy, hw, hh);
        ctx.beginPath();
        ctx.moveTo(hx - 8, hy);
        ctx.lineTo(hx + hw / 2, hy - 42);
        ctx.lineTo(hx + hw + 8, hy);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Warm lit window
        ctx.fillStyle = "#ffb833";
        ctx.fillRect(hx + hw * 0.38, hy + 28, 22, 26);
        ctx.strokeRect(hx + hw * 0.38, hy + 28, 22, 26);
      }

      // 4. Foreground Wooden Windowsill
      ctx.fillStyle = "#5c3b28";
      ctx.strokeStyle = "#0d1120";
      ctx.lineWidth = 4;
      ctx.fillRect(620, 385, 340, 155);
      ctx.strokeRect(620, 385, 340, 155);

      // 5. Alebrije wake -> burst into color -> fly lap -> sleep
      const colorMix = smoothstep(1.0, 1.7, s) * (1 - smoothstep(4.0, 4.7, s));
      const flyP = clamp01((s - 1.6) / 2.4);
      const ax = 740 - Math.sin(flyP * Math.PI) * 340;
      const ay = 358 - Math.sin(flyP * Math.PI) * 165;
      const awake = s > 0.9 && s < 4.2;
      drawAlebrije(ctx, ax, ay, colorMix, flyP > 0 && flyP < 1 ? s * 14 : 0, awake);

      // 6. Marigold petals during flight
      if (flyP > 0.05 && flyP < 0.95) {
        for (let i = 0; i < 10; i++) {
          const px = 220 + seeded(i * 5 + 1) * 520 + Math.sin(s * 3 + i) * 16;
          const py = ((s * 75 + i * 48) % 380);
          ctx.fillStyle = "#ffb833";
          ctx.beginPath();
          ctx.ellipse(px, py, 6, 3.5, s + i, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 7. DOM Bedtime Caption
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 4.0);
        const p = smoothstep(t0, t0 + 0.35, s);
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 8}px)`;
      });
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
