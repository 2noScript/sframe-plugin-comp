const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function drawStar(ctx, x, y, r, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.42;
    const ang = (i * Math.PI) / 5 - Math.PI / 2;
    if (i === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawPoodle(ctx, x, y, rot, bowProgress) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);

  // Body
  ctx.fillStyle = "#172b4d";
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 16, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Fluffy chest & tail pom
  ctx.beginPath();
  ctx.arc(16, -8, 15, 0, Math.PI * 2);
  ctx.arc(-28, -8, 7, 0, Math.PI * 2);
  ctx.fill();

  // Head & ear pom
  ctx.save();
  ctx.translate(22, -26 + bowProgress * 7);
  ctx.rotate(bowProgress * 0.35);
  ctx.fillStyle = "#172b4d";
  ctx.beginPath();
  ctx.arc(0, 0, 13, 0, Math.PI * 2);
  ctx.arc(-10, 4, 8, 0, Math.PI * 2);
  ctx.arc(10, -10, 6, 0, Math.PI * 2);
  ctx.fill();
  // Eye
  ctx.fillStyle = "#faf0d7";
  ctx.beginPath();
  ctx.arc(5, -2, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Red bow
  ctx.fillStyle = "#d93829";
  ctx.beginPath();
  ctx.moveTo(18, -14);
  ctx.lineTo(10, -19);
  ctx.lineTo(10, -9);
  ctx.closePath();
  ctx.moveTo(18, -14);
  ctx.lineTo(26, -19);
  ctx.lineTo(26, -9);
  ctx.closePath();
  ctx.fill();

  // Legs
  ctx.strokeStyle = "#172b4d";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-14, 10);
  ctx.lineTo(-16, 28);
  ctx.moveTo(12, 10);
  ctx.lineTo(16, 28);
  ctx.stroke();

  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".circus-canvas");
  const ctx = canvas.getContext("2d");
  const sign = root.querySelector(".circus-signboard");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Radiating Red & Cream Sunburst
      ctx.fillStyle = "#faf0d7";
      ctx.fillRect(0, 0, W, H);

      const cx = W * 0.5;
      const cy = H * 0.44;
      const rays = 24;
      const rayRot = s * 0.12;
      for (let i = 0; i < rays; i++) {
        if (i % 2 === 0) continue;
        const a0 = rayRot + (i / rays) * Math.PI * 2;
        const a1 = rayRot + ((i + 1) / rays) * Math.PI * 2;
        ctx.fillStyle = "#d93829";
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(a0) * 750, cy + Math.sin(a0) * 750);
        ctx.lineTo(cx + Math.cos(a1) * 750, cy + Math.sin(a1) * 750);
        ctx.closePath();
        ctx.fill();
      }

      // Soft warm radial spotlight
      const spot = ctx.createRadialGradient(cx, cy, 20, cx, cy, 340);
      spot.addColorStop(0, "rgba(242, 184, 75, 0.35)");
      spot.addColorStop(1, "rgba(23, 43, 77, 0.18)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H);

      // 2. Stage floor
      ctx.fillStyle = "#f2b84b";
      ctx.fillRect(0, 395, W, 145);
      ctx.fillStyle = "#172b4d";
      ctx.fillRect(0, 395, W, 6);

      // 3. Left Circus Ball
      const ballX = 250;
      const ballY = 365;
      ctx.save();
      ctx.translate(ballX, ballY);
      ctx.rotate(s * 0.8);
      ctx.fillStyle = "#faf0d7";
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#d93829";
      ctx.beginPath();
      ctx.arc(0, 0, 32, -0.5, 0.9);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, 0, 32, 2.2, 3.6);
      ctx.lineTo(0, 0);
      ctx.fill();
      ctx.strokeStyle = "#172b4d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // 4. Right Pedestal
      const pedX = 710;
      const pedY = 335;
      ctx.fillStyle = "#d93829";
      ctx.fillRect(pedX - 42, pedY, 84, 60);
      ctx.fillStyle = "#faf0d7";
      ctx.fillRect(pedX - 24, pedY, 16, 60);
      ctx.fillRect(pedX + 8, pedY, 16, 60);
      ctx.fillStyle = "#f2b84b";
      ctx.fillRect(pedX - 48, pedY - 10, 96, 12);
      ctx.strokeStyle = "#172b4d";
      ctx.lineWidth = 3;
      ctx.strokeRect(pedX - 42, pedY, 84, 60);

      // 5. Hanging Hoop + Animated Flames (ignites at 1.2s)
      const fireOn = smoothstep(1.2, 1.9, s);
      ctx.strokeStyle = "#172b4d";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, 0);
      ctx.lineTo(cx, cy - 68);
      ctx.stroke();

      if (fireOn > 0.01) {
        for (let i = 0; i < 16; i++) {
          const ang = (i / 16) * Math.PI * 2;
          const flick = Math.sin(s * 18 + i * 1.9) * 6;
          const fx = cx + Math.cos(ang) * 70;
          const fy = cy + Math.sin(ang) * 70;
          ctx.fillStyle = i % 2 === 0 ? "#ff772b" : "#f2b84b";
          ctx.beginPath();
          ctx.arc(fx, fy - flick * 0.5, (10 + (i % 3) * 3) * fireOn, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.strokeStyle = "#f2b84b";
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 34, 68, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = "#172b4d";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // 6. Poodle choreography: balance -> leap through hoop -> bow on pedestal
      const leap = clamp01((s - 2.0) / 1.45);
      const bow = smoothstep(3.5, 4.3, s);
      let px = ballX;
      let py = ballY - 58 + Math.sin(s * 5) * 2;
      let prot = Math.sin(s * 4) * 0.06;
      if (leap > 0 && leap < 1) {
        px = ballX + (pedX - ballX) * leap;
        py = ballY - 58 + (pedY - 38 - (ballY - 58)) * leap - Math.sin(leap * Math.PI) * 145;
        prot = -0.35 + leap * 0.7;
      } else if (leap >= 1) {
        px = pedX;
        py = pedY - 38;
        prot = 0;
      }
      drawPoodle(ctx, px, py, prot, bow);

      // 7. Navy Velvet Curtains framing sides
      for (const side of [-1, 1]) {
        const x0 = side < 0 ? 0 : W;
        const dir = side < 0 ? 1 : -1;
        ctx.fillStyle = "#172b4d";
        ctx.beginPath();
        ctx.moveTo(x0, 0);
        ctx.lineTo(x0 + dir * 138, 0);
        ctx.quadraticCurveTo(x0 + dir * 88, H * 0.48, x0 + dir * 116, H);
        ctx.lineTo(x0, H);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "#f2b84b";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x0 + dir * 136, 0);
        ctx.quadraticCurveTo(x0 + dir * 86, H * 0.48, x0 + dir * 114, H);
        ctx.stroke();
      }

      // 8. Hanging Paper Stars & Bunting Pennants
      drawStar(ctx, 185, 86 + Math.sin(s * 2.2) * 5, 18, "#f2b84b");
      drawStar(ctx, 775, 96 + Math.cos(s * 2.1) * 5, 18, "#f2b84b");
      drawStar(ctx, 330, 58, 12, "#faf0d7");
      drawStar(ctx, 630, 58, 12, "#faf0d7");

      const buntingDrop = smoothstep(3.3, 4.1, s);
      const by = -45 + buntingDrop * 45;
      const flags = 14;
      for (let i = 0; i < flags; i++) {
        const fx = 110 + (i / flags) * (W - 220);
        const fw = (W - 220) / flags;
        ctx.fillStyle = i % 3 === 0 ? "#d93829" : i % 3 === 1 ? "#f2b84b" : "#172b4d";
        ctx.beginPath();
        ctx.moveTo(fx, by);
        ctx.lineTo(fx + fw, by);
        ctx.lineTo(fx + fw / 2, by + 34);
        ctx.closePath();
        ctx.fill();
      }

      // 9. DOM Signboard reveal
      const signIn = smoothstep(4.1, 4.9, s);
      sign.style.opacity = String(signIn);
      sign.style.transform = `translate(-50%, ${(1 - signIn) * 18}px) scale(${0.92 + signIn * 0.08})`;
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
