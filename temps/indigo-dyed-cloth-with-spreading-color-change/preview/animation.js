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
  const canvas = root.querySelector(".indigo-canvas");
  const ctx = canvas.getContext("2d");
  const words = Array.from(root.querySelectorAll(".indigo-caption span"));

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // 1. Studio backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#232e42");
      bg.addColorStop(0.72, "#172033");
      bg.addColorStop(1, "#0b1a33");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // 2. Dye vat & concentric water ripples at bottom
      const vatY = 400;
      ctx.fillStyle = "#081428";
      ctx.fillRect(0, vatY, W, H - vatY);

      for (let i = 0; i < 4; i++) {
        const phase = (s * 0.65 + i * 0.25) % 1;
        const rx = 35 + phase * 220;
        const ry = 10 + phase * 48;
        ctx.strokeStyle = `rgba(116, 166, 232, ${(1 - phase) * 0.55})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(W * 0.5, vatY + 55, rx, ry, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 3. Suspended Adire Cloth lifting & oxidizing
      const lift = smoothstep(0.4, 3.0, s);
      const cw = 320;
      const ch = 310;
      const cx = W * 0.5;
      const cy = 225 - lift * 22;

      ctx.save();
      ctx.translate(cx, cy);

      // Cloth shadow
      ctx.shadowColor = "rgba(4, 10, 22, 0.5)";
      ctx.shadowBlur = 24;
      ctx.beginPath();
      ctx.roundRect(-cw / 2, -ch / 2, cw, ch, 8);
      ctx.fillStyle = "#c5d962"; // Initial reduced yellow-green
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.clip();

      // Spreading Indigo oxidation from outer edges inward (center mandala changes last!)
      const ox = smoothstep(1.0, 4.4, s);
      const innerClearR = Math.max(0, (1 - ox) * 240);
      const oxGrad = ctx.createRadialGradient(0, 0, innerClearR * 0.6, 0, 0, Math.max(10, innerClearR));
      oxGrad.addColorStop(0, "rgba(19, 47, 99, 0)");
      oxGrad.addColorStop(1, "#132f63");
      ctx.fillStyle = innerClearR < 4 ? "#132f63" : oxGrad;
      ctx.fillRect(-cw / 2, -ch / 2, cw, ch);

      // Vertical fabric fold shading
      for (let f = -3; f <= 3; f++) {
        ctx.fillStyle = f % 2 === 0 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.14)";
        ctx.fillRect(f * 44 - 12, -ch / 2, 24, ch);
      }

      // Crisp white Adire resist sun-mandala & concentric rings
      const resistAlpha = 0.35 + ox * 0.6;
      ctx.strokeStyle = `rgba(248, 250, 252, ${resistAlpha})`;
      for (const r of [118, 92, 62, 34]) {
        ctx.lineWidth = r === 62 ? 4 : 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 38, Math.sin(a) * 38);
        ctx.lineTo(Math.cos(a) * 116, Math.sin(a) * 116);
        ctx.stroke();
      }

      ctx.restore();

      // 4. Falling indigo droplets into vat
      for (let d = 0; d < 2; d++) {
        const dp = (s * 1.1 + d * 0.5) % 1;
        const dx = cx - 40 + d * 80;
        const dy = cy + ch / 2 + dp * (vatY + 55 - (cy + ch / 2));
        ctx.fillStyle = ox > 0.4 ? "#2655a8" : "#c5d962";
        ctx.beginPath();
        ctx.arc(dx, dy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // 5. DOM Serif Caption
      words.forEach((w) => {
        const t0 = Number(w.dataset.t || 3.5);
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
