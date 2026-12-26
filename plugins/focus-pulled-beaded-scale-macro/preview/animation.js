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

function drawDewdrop(ctx, x, y, r) {
  ctx.save();
  ctx.translate(x, y);
  // Shadow
  ctx.fillStyle = "rgba(5, 8, 22, 0.45)";
  ctx.beginPath();
  ctx.ellipse(3, 5, r * 1.05, r * 0.9, 0, 0, Math.PI * 2);
  ctx.fill();

  const grad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
  grad.addColorStop(0, "rgba(255, 255, 255, 0.85)");
  grad.addColorStop(0.35, "rgba(136, 232, 255, 0.35)");
  grad.addColorStop(0.85, "rgba(27, 79, 216, 0.45)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0.88)");
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Specular dot
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(-r * 0.36, -r * 0.36, r * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".macro-canvas");
  const ctx = canvas.getContext("2d");
  const words = Array.from(root.querySelectorAll(".macro-caption span"));

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const pan = smoothstep(0.0, 3.4, s);
      const focusSnap = smoothstep(2.3, 3.5, s);
      const camX = (1 - pan) * 180;
      const zoom = 1 + focusSnap * 0.08;

      ctx.fillStyle = "#0b1026";
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(W / 2, H / 2);
      ctx.scale(zoom, zoom);
      ctx.translate(-W / 2 - camX * 0.5, -H / 2);

      // 1. Overlapping iridescent beaded butterfly scales
      const cols = 30;
      const rows = 18;
      const sw = 44;
      const sh = 36;
      for (let r = -1; r < rows; r++) {
        for (let c = -2; c < cols; c++) {
          const x = c * sw + (r % 2 === 0 ? 0 : sw * 0.5);
          const y = r * (sh * 0.78);
          const dist = Math.hypot(x - (W * 0.5 + camX * 0.5), y - H * 0.46);
          const shimmer = 0.5 + 0.5 * Math.sin(c * 0.35 + r * 0.4 + s * 1.8);

          // Color shifts cobalt -> violet -> cyan
          const hue = 220 + shimmer * 45 + (dist < 150 ? -20 : 0);
          const lit = 26 + shimmer * 28 + (1 - clamp01(dist / 420)) * 18;

          ctx.fillStyle = `hsl(${hue}, 82%, ${lit}%)`;
          ctx.beginPath();
          ctx.roundRect(x - sw * 0.46, y - sh * 0.42, sw * 0.92, sh * 0.88, [6, 6, 18, 18]);
          ctx.fill();

          // Micro-ribbed scale highlight
          ctx.strokeStyle = `rgba(140, 232, 255, ${0.18 + shimmer * 0.22})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();
        }
      }

      // 2. Golden-black Butterfly Eyespot (slides to center)
      const eyeX = W * 0.5 + 150 * (1 - pan) + camX * 0.5;
      const eyeY = H * 0.45;
      const eyeGlow = ctx.createRadialGradient(eyeX, eyeY, 20, eyeX, eyeY, 130);
      eyeGlow.addColorStop(0, "#110d1a");
      eyeGlow.addColorStop(0.45, "#110d1a");
      eyeGlow.addColorStop(0.62, "#f5c542");
      eyeGlow.addColorStop(0.82, "#d97b1e");
      eyeGlow.addColorStop(1, "rgba(27, 79, 216, 0)");
      ctx.fillStyle = eyeGlow;
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 130, 0, Math.PI * 2);
      ctx.fill();

      // Velvety pupil + crisp white catchlight
      ctx.fillStyle = "#0b0812";
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 54, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(255, 255, 255, ${0.65 + focusSnap * 0.35})`;
      ctx.beginPath();
      ctx.arc(eyeX - 18, eyeY - 18, 10, 0, Math.PI * 2);
      ctx.fill();

      // 3. Glittering Dewdrops
      for (let i = 0; i < 8; i++) {
        const dx = 140 + seeded(i * 3 + 1) * 760;
        const dy = 90 + seeded(i * 3 + 2) * 330;
        const dr = 8 + seeded(i * 3 + 3) * 14;
        drawDewdrop(ctx, dx, dy, dr);
      }

      ctx.restore();

      // 4. Shallow-DOF edge vignette (softens edges, sharpens as focus snaps)
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.46, 130 + focusSnap * 70, W * 0.5, H * 0.5, 560);
      vig.addColorStop(0, "rgba(11, 16, 38, 0)");
      vig.addColorStop(1, `rgba(6, 9, 22, ${0.78 - focusSnap * 0.14})`);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // 5. Word-by-word serif captions
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 1);
        const p = smoothstep(t0, t0 + 0.35, s);
        w.style.opacity = String(p);
        w.style.transform = `translateY(${(1 - p) * 7}px)`;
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
