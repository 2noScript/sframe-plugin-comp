const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function easeOutCubic(t) {
  const u = 1 - clamp01(t);
  return 1 - u * u * u;
}

function seeded(i) {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function drawCloud(ctx, cx, cy, scale, alpha) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.globalAlpha = alpha;

  const puffs = [
    [-58, 12, 26],
    [-26, -6, 36],
    [14, -12, 42],
    [52, 4, 30],
    [0, 14, 34],
  ];

  const grad = ctx.createLinearGradient(0, -45, 0, 40);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.68, "#f3faff");
  grad.addColorStop(1, "#cde8fa");

  ctx.fillStyle = grad;
  ctx.beginPath();
  for (const [px, py, r] of puffs) {
    ctx.moveTo(px + r, py);
    ctx.arc(px, py, r, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.restore();
}

function drawHill(ctx, baseY, amp1, amp2, phase, topColor, botColor, highlightAlpha) {
  const grad = ctx.createLinearGradient(0, baseY - 60, 0, H + 40);
  grad.addColorStop(0, topColor);
  grad.addColorStop(1, botColor);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, H + 60);
  for (let x = 0; x <= W; x += 16) {
    const nx = x / W;
    const y =
      baseY +
      Math.sin(nx * Math.PI * 2 + phase) * amp1 +
      Math.sin(nx * Math.PI * 4.5 - phase * 0.7) * amp2;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H + 60);
  ctx.closePath();
  ctx.fill();

  if (highlightAlpha > 0) {
    ctx.save();
    ctx.strokeStyle = `rgba(225, 255, 190, ${highlightAlpha})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const nx = x / W;
      const y =
        baseY +
        Math.sin(nx * Math.PI * 2 + phase) * amp1 +
        Math.sin(nx * Math.PI * 4.5 - phase * 0.7) * amp2;
      if (x === 0) ctx.moveTo(x, y + 1.5);
      else ctx.lineTo(x, y + 1.5);
    }
    ctx.stroke();
    ctx.restore();
  }
}

function drawGlassBubble(ctx, x, y, r, alpha = 1) {
  if (r <= 1 || alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);

  const rim = ctx.createRadialGradient(0, 0, r * 0.15, 0, 0, r);
  rim.addColorStop(0, "rgba(255, 255, 255, 0.04)");
  rim.addColorStop(0.65, "rgba(170, 232, 255, 0.16)");
  rim.addColorStop(0.88, "rgba(210, 248, 255, 0.56)");
  rim.addColorStop(1, "rgba(255, 255, 255, 0.9)");
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
  ctx.lineWidth = Math.max(1, r * 0.045);
  ctx.stroke();

  // Upper-left specular crescent
  ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
  ctx.beginPath();
  ctx.ellipse(-r * 0.34, -r * 0.36, r * 0.28, r * 0.14, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fill();

  // Lower-right bounce light
  ctx.strokeStyle = "rgba(180, 248, 238, 0.55)";
  ctx.lineWidth = Math.max(1, r * 0.06);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.74, 0.25, 1.35);
  ctx.stroke();

  ctx.restore();
}

function drawChromeRing(ctx, x, y, rx, ry, tilt, spinPhase) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  const scaleY = Math.max(0.22, Math.abs(Math.cos(spinPhase)));
  ctx.scale(1, scaleY);

  const grad = ctx.createLinearGradient(-rx, -rx, rx, rx);
  grad.addColorStop(0, "#1f6880");
  grad.addColorStop(0.24, "#f4ffff");
  grad.addColorStop(0.5, "#6b93a8");
  grad.addColorStop(0.76, "#ffffff");
  grad.addColorStop(1, "#2a7ba0");

  ctx.shadowColor = "rgba(20, 90, 150, 0.25)";
  ctx.shadowBlur = 12;
  ctx.strokeStyle = grad;
  ctx.lineWidth = Math.max(6, rx * 0.22);
  ctx.beginPath();
  ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.shadowBlur = 0;
  ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, rx - 3, ry - 3, 0, -2.5, -0.4);
  ctx.stroke();
  ctx.restore();
}

function drawLeaf(ctx, x, y, scale, rot) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.scale(scale, scale);

  const grad = ctx.createLinearGradient(-24, -12, 24, 12);
  grad.addColorStop(0, "#a7f25c");
  grad.addColorStop(0.55, "#59c438");
  grad.addColorStop(1, "#2d8f22");

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(-26, 0);
  ctx.quadraticCurveTo(0, -18, 28, 0);
  ctx.quadraticCurveTo(0, 18, -26, 0);
  ctx.fill();

  ctx.strokeStyle = "rgba(235, 255, 210, 0.75)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-20, 0);
  ctx.lineTo(22, 0);
  ctx.stroke();
  ctx.restore();
}

function drawSparkle(ctx, x, y, size, alpha) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.quadraticCurveTo(0, 0, size, 0);
  ctx.quadraticCurveTo(0, 0, 0, size);
  ctx.quadraticCurveTo(0, 0, -size, 0);
  ctx.quadraticCurveTo(0, 0, 0, -size);
  ctx.fill();
  ctx.restore();
}

function drawBottle(ctx, cx, baseY, capProgress, seconds) {
  ctx.save();
  ctx.translate(cx, baseY);

  // Bottle shadow
  ctx.fillStyle = "rgba(18, 70, 42, 0.24)";
  ctx.beginPath();
  ctx.ellipse(0, 4, 52, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glass bottle silhouette
  ctx.beginPath();
  ctx.moveTo(-38, 0);
  ctx.lineTo(-42, -135);
  ctx.quadraticCurveTo(-42, -165, -16, -188);
  ctx.lineTo(-14, -222);
  ctx.lineTo(14, -222);
  ctx.lineTo(16, -188);
  ctx.quadraticCurveTo(42, -165, 42, -135);
  ctx.lineTo(38, 0);
  ctx.closePath();

  const glassGrad = ctx.createLinearGradient(-44, 0, 44, 0);
  glassGrad.addColorStop(0, "rgba(205, 246, 255, 0.85)");
  glassGrad.addColorStop(0.28, "rgba(142, 221, 235, 0.65)");
  glassGrad.addColorStop(0.65, "rgba(96, 198, 226, 0.72)");
  glassGrad.addColorStop(1, "rgba(225, 252, 255, 0.88)");
  ctx.fillStyle = glassGrad;
  ctx.fill();

  ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Inner sparkling water & rising micro-bubbles
  ctx.save();
  ctx.clip();
  const waterGrad = ctx.createLinearGradient(0, -175, 0, 0);
  waterGrad.addColorStop(0, "rgba(170, 240, 252, 0.55)");
  waterGrad.addColorStop(1, "rgba(56, 168, 212, 0.72)");
  ctx.fillStyle = waterGrad;
  ctx.fillRect(-45, -172, 90, 175);

  for (let i = 0; i < 16; i++) {
    const bx = -28 + seeded(i * 3 + 1) * 56;
    const speed = 28 + seeded(i * 3 + 2) * 34;
    const by = -((seconds * speed + seeded(i * 3 + 3) * 165) % 165);
    const br = 1.5 + seeded(i * 3 + 4) * 2.5;
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // Glossy vertical specular streak
  ctx.fillStyle = "rgba(255, 255, 255, 0.45)";
  ctx.fillRect(-30, -176, 10, 174);
  ctx.restore();

  // Translucent rounded label
  ctx.fillStyle = "rgba(255, 255, 255, 0.84)";
  ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-34, -124, 68, 56, 10);
  ctx.fill();
  ctx.stroke();

  // Water-drop icon on label
  ctx.fillStyle = "#2e8be0";
  ctx.beginPath();
  ctx.moveTo(0, -116);
  ctx.bezierCurveTo(9, -104, 10, -96, 0, -96);
  ctx.bezierCurveTo(-10, -96, -9, -104, 0, -116);
  ctx.fill();

  ctx.fillStyle = "#14365a";
  ctx.font = "800 11px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("AQUA SKY", 0, -82);
  ctx.font = "600 8px system-ui, sans-serif";
  ctx.fillStyle = "#2c6696";
  ctx.fillText("sparkling water", 0, -72);

  // Silver cap (pops off along parabolic arc)
  const capX = capProgress * 92;
  const capY = -226 - capProgress * 185 + capProgress * capProgress * 110;
  const capRot = capProgress * 4.8;
  const capAlpha = 1 - smoothstep(0.65, 1, capProgress);
  if (capAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = capAlpha;
    ctx.translate(capX, capY);
    ctx.rotate(capRot);
    const capGrad = ctx.createLinearGradient(-16, 0, 16, 0);
    capGrad.addColorStop(0, "#8fa8ba");
    capGrad.addColorStop(0.45, "#ffffff");
    capGrad.addColorStop(1, "#6c8aa0");
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(-16, -12, 32, 14, 3);
    ctx.fill();
    ctx.restore();
  }

  ctx.restore();
}

function drawFishBubble(ctx, cx, cy, r, seconds, alpha) {
  if (alpha <= 0.01 || r <= 2) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(cx, cy);

  // Water interior clipped to bubble
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
  ctx.clip();

  const wGrad = ctx.createLinearGradient(0, -r, 0, r);
  wGrad.addColorStop(0, "rgba(166, 232, 255, 0.36)");
  wGrad.addColorStop(0.5, "rgba(86, 198, 240, 0.56)");
  wGrad.addColorStop(1, "rgba(32, 134, 206, 0.72)");
  ctx.fillStyle = wGrad;
  ctx.fillRect(-r, -r, r * 2, r * 2);

  // Inner water wave
  ctx.fillStyle = "rgba(205, 246, 255, 0.28)";
  ctx.beginPath();
  ctx.moveTo(-r, 0);
  for (let x = -r; x <= r; x += 6) {
    const wy = -r * 0.14 + Math.sin(x * 0.08 + seconds * 5.2) * 5;
    ctx.lineTo(x, wy);
  }
  ctx.lineTo(r, r);
  ctx.lineTo(-r, r);
  ctx.closePath();
  ctx.fill();

  // Orange goldfish swimming
  const swimX = Math.sin(seconds * 2.1) * (r * 0.14);
  const swimY = Math.cos(seconds * 3.1) * (r * 0.08);
  const tailWag = Math.sin(seconds * 11) * 0.34;
  ctx.save();
  ctx.translate(swimX, swimY + 4);
  ctx.scale(r / 68, r / 68);

  // Tail fin
  ctx.save();
  ctx.translate(-22, 0);
  ctx.rotate(tailWag);
  ctx.fillStyle = "#ffb347";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(-20, -18, -26, -10);
  ctx.quadraticCurveTo(-18, 0, -26, 12);
  ctx.quadraticCurveTo(-18, 18, 0, 0);
  ctx.fill();
  ctx.restore();

  // Fish body
  const fishGrad = ctx.createLinearGradient(-24, -14, 24, 14);
  fishGrad.addColorStop(0, "#ff6a00");
  fishGrad.addColorStop(0.6, "#ff9933");
  fishGrad.addColorStop(1, "#ffd275");
  ctx.fillStyle = fishGrad;
  ctx.beginPath();
  ctx.ellipse(2, 0, 26, 15, 0, 0, Math.PI * 2);
  ctx.fill();

  // Dorsal fin
  ctx.fillStyle = "rgba(255, 194, 96, 0.85)";
  ctx.beginPath();
  ctx.moveTo(-8, -13);
  ctx.quadraticCurveTo(2, -25, 12, -12);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(17, -4, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#142840";
  ctx.beginPath();
  ctx.arc(18.2, -4, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();

  // Outer glossy bubble shell
  drawGlassBubble(ctx, 0, 0, r, 1);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".y2k-canvas");
  const ctx = canvas.getContext("2d");
  const cta = root.querySelector(".y2k-cta");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Camera tilt-up at 4.0s -> 5.2s
      const tilt = smoothstep(4.0, 5.2, s);
      const hillOffset = tilt * 155;

      // 1. Sky gradient
      const sky = ctx.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#2e8be0");
      sky.addColorStop(0.55, "#68b9f2");
      sky.addColorStop(1, "#a8d8f5");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // 2. Top-left sun glow + rotating rays
      const sunX = W * 0.12;
      const sunY = H * 0.16;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 260);
      sunGlow.addColorStop(0, "rgba(255, 255, 255, 0.95)");
      sunGlow.addColorStop(0.22, "rgba(235, 250, 255, 0.52)");
      sunGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(sunX, sunY);
      ctx.rotate(s * 0.08);
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2;
        ctx.save();
        ctx.rotate(ang);
        const rayGrad = ctx.createLinearGradient(0, 0, 420, 0);
        rayGrad.addColorStop(0, "rgba(255, 255, 255, 0.28)");
        rayGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = rayGrad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(420, -18);
        ctx.lineTo(420, 18);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();

      // 3. Layered clouds
      drawCloud(ctx, 210 + s * 8, 95 + tilt * 35, 0.95, 0.85);
      drawCloud(ctx, 740 - s * 10, 82 + tilt * 30, 1.15, 0.92);
      drawCloud(ctx, 510 + s * 6, 138 + tilt * 40, 0.72, 0.72);

      // 4. Rolling grassy hills (3 depth layers)
      drawHill(ctx, 315 + hillOffset, 22, 10, 0.4 + s * 0.05, "#92e650", "#55bb34", 0.35);
      drawHill(ctx, 365 + hillOffset, 26, 12, 1.8 - s * 0.04, "#7ed83a", "#3eaa2a", 0.45);
      drawHill(ctx, 425 + hillOffset, 18, 9, 3.1 + s * 0.06, "#69cc33", "#2b8d20", 0.55);

      // 5. Flowing white sine light bands
      ctx.save();
      for (let b = 0; b < 3; b++) {
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.22 - b * 0.05})`;
        ctx.lineWidth = 3 - b * 0.6;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 20) {
          const y =
            270 +
            b * 36 +
            hillOffset * 0.6 +
            Math.sin(x * 0.008 + s * 1.1 + b * 1.4) * 28;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // 6. Chrome rings
      drawChromeRing(ctx, 170, 225 - Math.sin(s * 1.3) * 14, 52, 26, -0.35, s * 1.5);
      drawChromeRing(ctx, 785, 210 + Math.cos(s * 1.1) * 16, 62, 30, 0.32, s * 1.3 + 1.1);
      drawChromeRing(ctx, 690, 345 - Math.sin(s * 1.6) * 10, 34, 17, -0.22, s * 1.8 + 2.2);

      // 7. Bottle + Cap Pop (0.5s -> 1.4s)
      const capProgress = smoothstep(0.5, 1.4, s);
      const bottleBaseY = 516 + hillOffset * 1.15;
      drawBottle(ctx, W * 0.5, bottleBaseY, capProgress, s);

      // 8. Fizz cluster (0.9s -> 2.0s)
      const fizzIn = smoothstep(0.9, 1.35, s);
      const fizzOut = 1 - smoothstep(1.65, 2.15, s);
      const fizzAlpha = fizzIn * fizzOut;
      if (fizzAlpha > 0.01) {
        for (let i = 0; i < 14; i++) {
          const ang = seeded(i * 5 + 1) * Math.PI * 2;
          const dist = (14 + seeded(i * 5 + 2) * 58) * easeOutCubic(clamp01((s - 0.9) / 0.8));
          const bx = W * 0.5 + Math.cos(ang) * dist;
          const by = 270 - (s - 0.9) * 55 + Math.sin(ang) * dist * 0.7;
          drawGlassBubble(ctx, bx, by, 7 + seeded(i * 5 + 3) * 12, fizzAlpha * 0.9);
        }
      }

      // 9. Hero Fish Bubble (1.3s -> 4.8s, floats above screen at tilt)
      const fishAppear = smoothstep(1.25, 1.75, s);
      const fishAscend = smoothstep(4.0, 5.2, s);
      const fishY = 235 - fishAppear * 25 + Math.sin(s * 2.4) * 10 - fishAscend * 340;
      const fishR = 68 * (0.35 + 0.65 * easeOutCubic(clamp01((s - 1.2) / 0.6)));
      drawFishBubble(ctx, W * 0.5, fishY, fishR, s, fishAppear * (1 - smoothstep(4.7, 5.2, s)));

      // 10. Continuous rising glass bubbles + diagonal leaves + sparkles
      for (let i = 0; i < 12; i++) {
        const bx = 70 + seeded(i * 7 + 1) * (W - 140) + Math.sin(s * 1.4 + i) * 16;
        const speed = 38 + seeded(i * 7 + 2) * 42;
        const by = H + 50 - ((s * speed + seeded(i * 7 + 3) * (H + 100)) % (H + 100));
        const br = 10 + seeded(i * 7 + 4) * 22;
        drawGlassBubble(ctx, bx, by, br, 0.85);
      }

      drawLeaf(ctx, 130 + s * 22, 330 - s * 18, 0.9, -0.4 + Math.sin(s * 2) * 0.15);
      drawLeaf(ctx, 830 - s * 24, 360 - s * 20, 1.05, 0.5 + Math.cos(s * 1.8) * 0.18);
      drawLeaf(ctx, 290 + s * 16, 150 - s * 10, 0.7, 0.2 + Math.sin(s * 2.3) * 0.2);

      for (let i = 0; i < 10; i++) {
        const sx = 80 + seeded(i * 11 + 1) * (W - 160);
        const sy = 50 + seeded(i * 11 + 2) * (H - 180);
        const pulse = 0.35 + 0.65 * Math.abs(Math.sin(s * 2.8 + i * 0.9));
        drawSparkle(ctx, sx, sy, 6 + seeded(i * 11 + 3) * 7, pulse);
      }

      // 11. Glossy DOM Glass Pill CTA
      const ctaIn = smoothstep(4.25, 5.1, s);
      cta.style.opacity = String(ctaIn);
      cta.style.transform = `translateY(${(1 - ctaIn) * 20}px) scale(${0.88 + ctaIn * 0.12})`;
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
