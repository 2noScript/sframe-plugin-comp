const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOut = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};

function createClothCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  const g = ctx.createRadialGradient(w * 0.5, h * 0.48, 40, w * 0.5, h * 0.48, w * 0.6);
  g.addColorStop(0, "#f2eee4");
  g.addColorStop(0.7, "#e7e2d6");
  g.addColorStop(1, "#cfc7b7");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(80, 68, 52, 0.045)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 6) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
  }
  for (let y = 0; y < h; y += 6) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }
  return c;
}

function drawSwirlRim(ctx, cx, cy, r, progress, rot) {
  if (progress <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  const count = 12;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const localP = clamp01((progress - i / count * 0.65) / 0.35);
    if (localP <= 0) continue;
    ctx.save();
    ctx.rotate(a);
    ctx.globalAlpha = localP;
    ctx.strokeStyle = "#2a4bb0";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.arc(r, 0, 12, 0, Math.PI * 1.45);
    ctx.stroke();
    ctx.strokeStyle = "rgba(127, 155, 224, 0.48)";
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawBodhiRim(ctx, cx, cy, r, alpha, rot) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.globalAlpha = alpha;
  for (let i = 0; i < 12; i++) {
    ctx.save();
    ctx.rotate((i / 12) * Math.PI * 2);
    ctx.fillStyle = "rgba(77, 111, 200, 0.68)";
    ctx.beginPath();
    ctx.moveTo(r - 12, 0);
    ctx.quadraticCurveTo(r, -12, r + 14, 0);
    ctx.quadraticCurveTo(r, 12, r - 12, 0);
    ctx.fill();
    ctx.strokeStyle = "#163a96";
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawCobaltText(ctx, cx, cy, p1, p2, bleedBreath) {
  const drawLayer = (text, y, size, p) => {
    if (p <= 0) return;
    ctx.save();
    ctx.font = `italic 700 ${size}px 'Lora', Georgia, serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.beginPath();
    ctx.rect(cx - 150, y - size, 300 * p, size * 2);
    ctx.clip();

    // Multi-layer wet cobalt bleed
    ctx.shadowColor = "rgba(127, 155, 224, 0.55)";
    ctx.shadowBlur = 14 + bleedBreath * 4;
    ctx.fillStyle = "rgba(77, 111, 200, 0.55)";
    ctx.fillText(text, cx, y);

    ctx.shadowBlur = 4;
    ctx.shadowColor = "rgba(42, 75, 176, 0.7)";
    ctx.fillStyle = "#163a96";
    ctx.fillText(text, cx, y);
    ctx.restore();
  };
  drawLayer("Men lam", cy - 22, 46, p1);
  drawLayer("Bát Tràng", cy + 26, 38, p2);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const topLabel = root.querySelector(".top-label");
  const bottomSub = root.querySelector(".bottom-sub");
  if (!canvas || !topLabel || !bottomSub) throw new Error("Missing Bat Trang elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cloth = createClothCanvas(W, H);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const zoom = 1.12 - 0.12 * easeOut(t / 0.85);
      const cx = W * 0.5;
      const cy = H * 0.5;
      const plateR = 192 * zoom;

      const rimRingP = easeOut((t - 0.65) / 1.1);
      const textP1 = easeOut((t - 1.55) / 0.85);
      const textP2 = easeOut((t - 2.25) / 0.85);
      const spinP = t >= 3.4 ? easeInOut((t - 3.4) / 1.15) : 0;
      const spinAngle = spinP * Math.PI * 2;
      const bleedBreath = 0.5 + 0.5 * Math.sin(t * 2.1);

      topLabel.style.opacity = String(easeOut((t - 0.4) / 0.5));
      bottomSub.style.opacity = String(easeOut((t - 4.4) / 0.6));
      bottomSub.style.transform = `translateX(-50%) translateY(${(1 - easeOut((t - 4.4) / 0.6)) * 10}px)`;

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(cloth, 0, 0);

      // Soft warm-gray drop shadow under plate
      ctx.fillStyle = "rgba(45, 38, 28, 0.2)";
      ctx.beginPath();
      ctx.ellipse(cx + 4, cy + 20, plateR * 1.01, plateR * 0.99, 0, 0, Math.PI * 2);
      ctx.fill();

      // White porcelain plate
      const pg = ctx.createRadialGradient(cx - plateR * 0.28, cy - plateR * 0.28, 12, cx, cy, plateR);
      pg.addColorStop(0, "#ffffff");
      pg.addColorStop(0.75, "#f4f6f8");
      pg.addColorStop(0.93, "#e3e8ee");
      pg.addColorStop(1, "#c9d1da");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(cx, cy, plateR, 0, Math.PI * 2);
      ctx.fill();

      // Inner well shadow
      ctx.strokeStyle = "rgba(155, 168, 185, 0.42)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, plateR * 0.66, 0, Math.PI * 2);
      ctx.stroke();

      // Cobalt rim rings
      if (rimRingP > 0) {
        ctx.save();
        ctx.strokeStyle = "#1d3f9e";
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(cx, cy, plateR * 0.91, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * rimRingP);
        ctx.stroke();
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(cx, cy, plateR * 0.87, -Math.PI * 0.5, -Math.PI * 0.5 + Math.PI * 2 * rimRingP);
        ctx.stroke();
        ctx.restore();
      }

      // Rim motifs swap during spin
      if (spinP < 0.55) {
        drawSwirlRim(ctx, cx, cy, plateR * 0.78, rimRingP * (1 - spinP * 1.5), spinAngle);
      }
      if (spinP > 0.35) {
        drawBodhiRim(ctx, cx, cy, plateR * 0.78, clamp01((spinP - 0.35) / 0.5), spinAngle);
      }

      // Spin drag streaks & arc arrow
      if (spinP > 0 && spinP < 1) {
        const dragAlpha = Math.sin(spinP * Math.PI) * 0.55;
        ctx.save();
        ctx.strokeStyle = `rgba(42, 75, 176, ${dragAlpha})`;
        ctx.lineWidth = 6;
        ctx.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          const a = spinAngle + (i / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.arc(cx, cy, plateR * 0.78, a - 0.38, a);
          ctx.stroke();
        }
        // Rotation arc arrow on right
        ctx.strokeStyle = "#1d3f9e";
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.arc(cx, cy, plateR + 22, -0.45, 0.45);
        ctx.stroke();
        ctx.restore();
      }

      // Glossy rim highlight
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.75)";
      ctx.lineWidth = 5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy, plateR * 0.94, Math.PI * 1.08, Math.PI * 1.38);
      ctx.stroke();
      ctx.restore();

      // Center calligraphy (stays still while rim spins!)
      drawCobaltText(ctx, cx, cy, textP1, textP2, bleedBreath);

      // Bamboo brush entering from top-left (0.3s -> 3.2s)
      if (t >= 0.25 && t < 3.3) {
        const brushOut = easeOut((t - 2.95) / 0.35);
        const bx = cx - 90 + (textP1 * 170) - brushOut * 180;
        const by = cy - 22 + (textP2 * 48) - brushOut * 140;
        ctx.save();
        ctx.translate(bx, by);
        ctx.rotate(-0.65);
        ctx.fillStyle = "#1d3f9e";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-8, -18, 0, -28);
        ctx.quadraticCurveTo(8, -18, 0, 0);
        ctx.fill();
        ctx.fillStyle = "#2a2a2a";
        ctx.fillRect(-5, -42, 10, 16);
        const bg = ctx.createLinearGradient(-5, -160, 5, -42);
        bg.addColorStop(0, "#6e4a26");
        bg.addColorStop(0.5, "#d8b07a");
        bg.addColorStop(1, "#a37a4c");
        ctx.fillStyle = bg;
        ctx.fillRect(-4.5, -165, 9, 123);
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
