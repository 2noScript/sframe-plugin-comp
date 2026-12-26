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
  const canvas = root.querySelector(".ebru-canvas");
  const ctx = canvas.getContext("2d");
  const lockup = root.querySelector(".ebru-lockup");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Wooden marbling tray
      ctx.fillStyle = "#4d2e1a";
      ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "#5e3a22";
      ctx.fillRect(24, 24, W - 48, H - 48);

      // Water bath
      const tx = 64;
      const ty = 46;
      const tw = W - 128;
      const th = H - 92;
      ctx.fillStyle = "#e4ecf2";
      ctx.fillRect(tx, ty, tw, th);

      ctx.save();
      ctx.beginPath();
      ctx.rect(tx, ty, tw, th);
      ctx.clip();

      // 2. Ambient marbled background swirls
      const swirl = smoothstep(0.3, 2.8, s);
      for (let i = 0; i < 12; i++) {
        const bx = tx + ((i * 83 + 60) % tw);
        const by = ty + ((i * 117 + 70) % th) + swirl * Math.sin(i + s) * 18;
        ctx.fillStyle = i % 2 === 0 ? "rgba(46, 95, 168, 0.35)" : "rgba(242, 197, 66, 0.32)";
        ctx.beginPath();
        ctx.ellipse(bx, by, 38 + swirl * 28, 22 - swirl * 6, swirl * 0.6 + i, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Central Pigment Drops -> Needle-Pulled Ebru Tulip
      const cx = W * 0.5;
      const cy = H * 0.48;
      const pullStem = smoothstep(0.8, 1.9, s);
      const pullPetal = smoothstep(1.6, 2.9, s);

      // Emerald stem drop pulled downward
      ctx.fillStyle = "#3b8c6e";
      ctx.beginPath();
      ctx.ellipse(cx, cy + 48 + pullStem * 28, 22 - pullStem * 14, 22 + pullStem * 56, 0, 0, Math.PI * 2);
      ctx.fill();

      // Leaf flares
      if (pullStem > 0.2) {
        ctx.beginPath();
        ctx.ellipse(cx - 28 * pullStem, cy + 72, 26 * pullStem, 9, -0.45, 0, Math.PI * 2);
        ctx.ellipse(cx + 28 * pullStem, cy + 72, 26 * pullStem, 9, 0.45, 0, Math.PI * 2);
        ctx.fill();
      }

      // Crimson & Gold tulip head pulled into 3 pointed petals
      ctx.fillStyle = "#d93829";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 18, 46 * (1 - pullPetal * 0.35), 42 + pullPetal * 18, 0, 0, Math.PI * 2);
      ctx.fill();

      if (pullPetal > 0.05) {
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(cx, cy + 12);
          ctx.quadraticCurveTo(cx + side * 52 * pullPetal, cy - 28, cx + side * 34 * pullPetal, cy - 78 * pullPetal);
          ctx.quadraticCurveTo(cx + side * 12, cy - 34, cx, cy + 12);
          ctx.fill();
        }
        // Center pointed petal
        ctx.beginPath();
        ctx.moveTo(cx - 18, cy);
        ctx.quadraticCurveTo(cx, cy - 92 * pullPetal, cx + 18, cy);
        ctx.fill();
      }

      // Gold inner vein
      ctx.fillStyle = "#f2c542";
      ctx.beginPath();
      ctx.ellipse(cx, cy - 14 - pullPetal * 14, 14, 14 + pullPetal * 20, 0, 0, Math.PI * 2);
      ctx.fill();

      // 4. Steel marbling needle gliding during pull
      if (s > 0.6 && s < 3.1) {
        const nx = cx + Math.sin(s * 3.2) * 38;
        const ny = cy - 45 + (1 - pullPetal) * 60;
        ctx.strokeStyle = "#cbd5e1";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.lineTo(nx + 95, ny - 115);
        ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. Cotton Paper Print Lift (3.1s -> 4.4s)
      const paperLift = smoothstep(3.1, 4.3, s);
      if (paperLift > 0.01) {
        ctx.strokeStyle = `rgba(250, 245, 232, ${paperLift * 0.9})`;
        ctx.lineWidth = 10 * paperLift;
        ctx.strokeRect(tx + 12, ty + 12, tw - 24, th - 24);
      }

      ctx.restore();

      // 6. DOM Shop Lockup
      const lockIn = smoothstep(3.9, 4.8, s);
      lockup.style.opacity = String(lockIn);
      lockup.style.transform = `translate(-50%, ${(1 - lockIn) * 14}px)`;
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
