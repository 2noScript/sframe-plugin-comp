const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutExpo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

function createDiepPaper(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#efe2c2";
  ctx.fillRect(0, 0, w, h);

  // Horizontal paper fibers
  ctx.strokeStyle = "rgba(140, 115, 75, 0.22)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 180; i++) {
    const x = hash(i * 11) * w;
    const y = hash(i * 17) * h;
    const len = 14 + hash(i * 23) * 44;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len, y + (hash(i * 29) - 0.5) * 2);
    ctx.stroke();
  }

  // Diep shell glitter grains
  for (let i = 0; i < 70; i++) {
    ctx.fillStyle = "rgba(255, 252, 235, 0.65)";
    ctx.fillRect(hash(i * 37) * w, hash(i * 41) * h, 2, 2);
  }

  // Nested woodblock border
  ctx.strokeStyle = "#1d1712";
  ctx.lineWidth = 5;
  ctx.strokeRect(12, 12, w - 24, h - 24);
  ctx.strokeStyle = "#b8262a";
  ctx.lineWidth = 2.5;
  ctx.strokeRect(20, 20, w - 40, h - 40);
  return c;
}

function drawDongHoPig(ctx, x, y, bounce) {
  ctx.save();
  ctx.translate(x, y - bounce);

  // Dirt path + blue-green grass
  ctx.fillStyle = "#1d1712";
  ctx.beginPath();
  ctx.ellipse(0, 68, 130, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#2e5f63";
  for (const gx of [-115, -95, 92, 112]) {
    ctx.beginPath();
    ctx.moveTo(gx, 66);
    ctx.quadraticCurveTo(gx - 8, 42, gx, 34);
    ctx.quadraticCurveTo(gx + 8, 42, gx, 66);
    ctx.fill();
  }

  // Pig body (mineral black + carved cream lines)
  ctx.fillStyle = "#1d1712";
  ctx.beginPath();
  ctx.ellipse(0, 10, 86, 56, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  for (const lx of [-50, -18, 22, 52]) {
    ctx.fillRect(lx - 8, 48, 16, 20);
  }

  // Snout + ear
  ctx.fillStyle = "#e3a51c";
  ctx.strokeStyle = "#1d1712";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(-86, 6, 18, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#b8262a";
  ctx.beginPath();
  ctx.moveTo(-48, -32);
  ctx.lineTo(-26, -62);
  ctx.lineTo(-10, -34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Yin-yang swirl on belly
  ctx.fillStyle = "#f6ecd2";
  ctx.beginPath();
  ctx.arc(8, 10, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#b8262a";
  ctx.beginPath();
  ctx.arc(8, 10, 26, -Math.PI / 2, Math.PI / 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(8, -3, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f6ecd2";
  ctx.beginPath();
  ctx.arc(8, 23, 13, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = "#f6ecd2";
  ctx.beginPath();
  ctx.arc(-58, -8, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawCoin(ctx, x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.fillStyle = "#e3a51c";
  ctx.strokeStyle = "#1d1712";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, 0, 17, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#efe2c2";
  ctx.fillRect(-5, -5, 10, 10);
  ctx.strokeRect(-5, -5, 10, 10);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const expFill = root.querySelector(".exp-fill");
  const dialogueText = root.querySelector(".dialogue-text");
  if (!canvas || !expFill || !dialogueText) throw new Error("Missing Dong Ho RPG elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const paper = createDiepPaper(W, H);
  const fullText = "Log spending 7 days straight — Steady Ledger ×1!";

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const expP = easeOut((t - 1.0) / 2.2);
      expFill.style.width = `${30 + 68 * expP}%`;

      const typeCount = Math.floor(clamp01((t - 0.8) / 2.4) * fullText.length);
      dialogueText.textContent = fullText.slice(0, Math.max(12, typeCount));

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(paper, 0, 0);

      // Swirling folk clouds
      for (const [cx, cy] of [[185, 165], [775, 165]]) {
        ctx.save();
        ctx.translate(cx + Math.sin(t * 0.9) * 8, cy);
        ctx.fillStyle = "#f6ecd2";
        ctx.strokeStyle = "#1d1712";
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(-20, 4, 18, 0, Math.PI * 2);
        ctx.arc(4, -6, 22, 0, Math.PI * 2);
        ctx.arc(28, 4, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Falling coins
      const bounce = Math.abs(Math.sin(t * 4.2)) * 8;
      for (let i = 0; i < 3; i++) {
        const cp = clamp01((t - i * 0.55) / 1.4);
        if (cp > 0 && cp < 1) {
          drawCoin(ctx, 430 + i * 52, 125 + cp * 155);
        }
      }

      drawDongHoPig(ctx, 480, 295, bounce);

      // Floating +120 EXP
      if (t >= 1.5) {
        const fp = clamp01((t - 1.5) / 1.5);
        ctx.save();
        ctx.globalAlpha = 1 - Math.max(0, (fp - 0.7) / 0.3);
        ctx.font = "900 24px 'Be Vietnam Pro', system-ui, sans-serif";
        ctx.fillStyle = "#b8262a";
        ctx.textAlign = "center";
        ctx.fillText("+120 EXP", 480, 200 - fp * 42);
        ctx.restore();
      }

      // Red QUEST COMPLETE seal
      if (t >= 3.5) {
        const sp = easeOutExpo((t - 3.5) / 0.25);
        ctx.save();
        ctx.translate(650, 238);
        ctx.rotate(-0.21);
        ctx.scale(1.45 - 0.45 * sp, 1.45 - 0.45 * sp);
        ctx.globalAlpha = sp;
        ctx.fillStyle = "#c8202a";
        ctx.beginPath();
        ctx.roundRect(-84, -34, 168, 68, 8);
        ctx.fill();
        ctx.strokeStyle = "#f6ecd2";
        ctx.lineWidth = 2.5;
        ctx.strokeRect(-76, -26, 152, 52);
        ctx.fillStyle = "#f6ecd2";
        ctx.font = "900 18px 'Be Vietnam Pro', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("QUEST", 0, -4);
        ctx.fillText("COMPLETE", 0, 18);
        ctx.restore();
      }

      // Mother-of-pearl sheen sweep
      if (t >= 4.35) {
        const mp = clamp01((t - 4.35) / 1.2);
        const sx = -200 + mp * (W + 400);
        const sg = ctx.createLinearGradient(sx - 90, 0, sx + 90, H);
        sg.addColorStop(0, "rgba(255, 215, 240, 0)");
        sg.addColorStop(0.35, "rgba(255, 215, 240, 0.35)");
        sg.addColorStop(0.55, "rgba(201, 244, 255, 0.35)");
        sg.addColorStop(0.75, "rgba(255, 243, 192, 0.35)");
        sg.addColorStop(1, "rgba(255, 243, 192, 0)");
        ctx.fillStyle = sg;
        ctx.fillRect(0, 0, W, H);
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
