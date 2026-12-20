const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function mix(a, b, t) {
  return a + (b - a) * t;
}

function seeded(i) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawCurtain(ctx, side, s) {
  ctx.save();
  const isLeft = side < 0;
  const x0 = isLeft ? 0 : W;
  const dir = isLeft ? 1 : -1;
  const sway = Math.sin(s * 1.4 + (isLeft ? 0 : 1.5)) * 5;

  const grad = ctx.createLinearGradient(x0, 0, x0 + dir * 185, 0);
  grad.addColorStop(0, "#5e091f");
  grad.addColorStop(0.55, "#a81838");
  grad.addColorStop(1, "#3b0616");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(x0, 0);
  ctx.lineTo(x0 + dir * (175 + sway), 0);
  ctx.quadraticCurveTo(x0 + dir * (115 + sway), H * 0.45, x0 + dir * (162 + sway), H);
  ctx.lineTo(x0, H);
  ctx.closePath();
  ctx.fill();

  // Fold lines
  ctx.strokeStyle = "rgba(255, 120, 150, 0.22)";
  ctx.lineWidth = 3;
  for (let f = 1; f <= 3; f++) {
    const fx = x0 + dir * f * 40;
    ctx.beginPath();
    ctx.moveTo(fx, 0);
    ctx.quadraticCurveTo(fx - dir * 12, H * 0.5, fx + dir * 8, H);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCandle(ctx, x, y, s, greenMix) {
  ctx.save();
  ctx.translate(x, y);
  // Candle body
  ctx.fillStyle = "#f2dec0";
  ctx.fillRect(-10, 0, 20, 64);
  ctx.fillStyle = "#d9b98f";
  ctx.fillRect(2, 0, 8, 64);

  // Flame flicker
  const flick = Math.sin(s * 18 + x) * 2.5;
  const glowR = 46 + Math.sin(s * 14) * 6;
  const glow = ctx.createRadialGradient(flick, -14, 2, flick, -14, glowR);
  glow.addColorStop(0, greenMix > 0.5 ? "rgba(180,255,140,0.7)" : "rgba(255,210,100,0.7)");
  glow.addColorStop(1, "rgba(255,140,40,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(flick, -14, glowR, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#ffb84d";
  ctx.beginPath();
  ctx.moveTo(0, -2);
  ctx.quadraticCurveTo(-8, -12, flick, -28);
  ctx.quadraticCurveTo(8, -12, 0, -2);
  ctx.fill();

  ctx.fillStyle = "#fff7d6";
  ctx.beginPath();
  ctx.ellipse(flick * 0.4, -10, 3, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".horror-canvas");
  const ctx = canvas.getContext("2d");
  const titleEl = root.querySelector(".horror-poster-title");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const greenSurge = smoothstep(1.75, 2.7, s);
      const zoom = 1 + smoothstep(3.4, 5.2, s) * 0.06;

      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-W / 2, -H / 2);

      // 1. Deep plum parlor backdrop + dynamic radial burst
      ctx.fillStyle = "#1d0b24";
      ctx.fillRect(0, 0, W, H);

      const rCol = Math.round(mix(140, 66, greenSurge));
      const gCol = Math.round(mix(58, 255, greenSurge));
      const bCol = Math.round(mix(242, 110, greenSurge));
      const burst = ctx.createRadialGradient(W * 0.5, H * 0.58, 24, W * 0.5, H * 0.52, 390);
      burst.addColorStop(0, `rgba(${rCol}, ${gCol}, ${bCol}, ${0.58 + greenSurge * 0.25})`);
      burst.addColorStop(0.55, `rgba(${rCol}, ${gCol}, ${bCol}, 0.16)`);
      burst.addColorStop(1, "rgba(29, 11, 36, 0)");
      ctx.fillStyle = burst;
      ctx.fillRect(0, 0, W, H);

      // 2. Fortune-teller witch
      ctx.save();
      ctx.translate(W * 0.5, H * 0.42);

      // Dark cloak & shoulders
      ctx.fillStyle = "#2b0d36";
      ctx.beginPath();
      ctx.moveTo(-135, 160);
      ctx.quadraticCurveTo(-110, 20, -48, 0);
      ctx.lineTo(48, 0);
      ctx.quadraticCurveTo(110, 20, 135, 160);
      ctx.closePath();
      ctx.fill();

      // Hood & face
      ctx.fillStyle = "#46144d";
      ctx.beginPath();
      ctx.ellipse(0, -45, 72, 84, 0, 0, Math.PI * 2);
      ctx.fill();

      // Face lit by orb
      ctx.fillStyle = greenSurge > 0.4 ? "#b6e6a8" : "#e3c0d8";
      ctx.beginPath();
      ctx.ellipse(0, -42, 46, 56, 0, 0, Math.PI * 2);
      ctx.fill();

      // Gold hoop earrings
      ctx.strokeStyle = "#f5c542";
      ctx.lineWidth = 4;
      for (const ex of [-48, 48]) {
        ctx.beginPath();
        ctx.arc(ex, -24, 12, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Emerald eyes
      for (const ex of [-17, 17]) {
        ctx.fillStyle = "#180a1f";
        ctx.beginPath();
        ctx.ellipse(ex, -52, 10, 6, ex < 0 ? 0.15 : -0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#3bf268";
        ctx.beginPath();
        ctx.arc(ex, -52, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crimson lips curving into grin
      const grin = smoothstep(2.4, 3.6, s);
      ctx.strokeStyle = "#e81e4a";
      ctx.lineWidth = 4.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-16, -20);
      ctx.quadraticCurveTo(0, -14 + grin * 12, 16, -20 - grin * 4);
      ctx.stroke();

      // Raised hands flanking crystal ball (x-ray bone flash during surge!)
      const xray = Math.sin(clamp01((s - 1.9) / 0.9) * Math.PI);
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 95, 58);
        ctx.rotate(side * -0.25);
        ctx.fillStyle = xray > 0.35 ? "#110818" : "#d9b4cb";
        ctx.beginPath();
        ctx.roundRect(-16, -24, 32, 54, 12);
        ctx.fill();
        if (xray > 0.35) {
          ctx.strokeStyle = "#42ff6e";
          ctx.lineWidth = 2.5;
          for (const fx of [-8, 0, 8]) {
            ctx.beginPath();
            ctx.moveTo(fx, -18);
            ctx.lineTo(fx, 18);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
      ctx.restore();

      // 3. Table & Crystal Ball
      ctx.fillStyle = "#220e28";
      ctx.fillRect(0, 365, W, 175);
      ctx.fillStyle = "#4a174f";
      ctx.fillRect(0, 365, W, 10);

      drawCandle(ctx, W * 0.28, 305, s, greenSurge);
      drawCandle(ctx, W * 0.72, 305, s + 1.2, greenSurge);

      // Crystal ball
      const orbX = W * 0.5;
      const orbY = 332;
      const orbR = 66;
      const orbGrad = ctx.createRadialGradient(orbX - 18, orbY - 18, 6, orbX, orbY, orbR);
      orbGrad.addColorStop(0, "#ffffff");
      orbGrad.addColorStop(0.3, `rgb(${rCol}, ${gCol}, ${bCol})`);
      orbGrad.addColorStop(1, "#1e0a2e");
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(orbX, orbY, orbR, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.85)`;
      ctx.lineWidth = 3;
      ctx.stroke();

      // Stand
      ctx.fillStyle = "#f5c542";
      ctx.beginPath();
      ctx.roundRect(orbX - 34, orbY + 58, 68, 16, 6);
      ctx.fill();

      // 4. Black cat silhouette stepping in on right (3.0s -> 4.3s)
      const catIn = smoothstep(3.0, 4.3, s);
      if (catIn > 0.01) {
        ctx.save();
        ctx.translate(W * 0.77 + (1 - catIn) * 140, 435);
        ctx.fillStyle = "#0b0410";
        // Body
        ctx.beginPath();
        ctx.ellipse(0, 0, 34, 46, 0, 0, Math.PI * 2);
        ctx.fill();
        // Head + ears
        ctx.beginPath();
        ctx.arc(-8, -54, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-26, -68);
        ctx.lineTo(-22, -92);
        ctx.lineTo(-8, -74);
        ctx.moveTo(8, -68);
        ctx.lineTo(10, -92);
        ctx.lineTo(-4, -74);
        ctx.fill();
        // Glowing green eyes
        ctx.fillStyle = "#42ff6e";
        ctx.beginPath();
        ctx.ellipse(-16, -56, 4.5, 2.5, 0.2, 0, Math.PI * 2);
        ctx.ellipse(0, -56, 4.5, 2.5, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 5. Velvet Curtains
      drawCurtain(ctx, -1, s);
      drawCurtain(ctx, 1, s);

      // 6. Subtle 35mm film grain & vignette
      const grainSeed = Math.floor(s * 24);
      ctx.fillStyle = "rgba(255, 243, 220, 0.05)";
      for (let i = 0; i < 120; i++) {
        const gx = seeded(i * 5 + grainSeed) * W;
        const gy = seeded(i * 7 + grainSeed) * H;
        ctx.fillRect(gx, gy, 2, 2);
      }

      ctx.restore();

      // 7. DOM Poster Title slam
      const titleIn = smoothstep(4.0, 4.8, s);
      titleEl.style.opacity = String(titleIn);
      titleEl.style.transform = `scale(${1.14 - titleIn * 0.14})`;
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
