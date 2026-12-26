const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function createLedPanel(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b0a09";
  ctx.fillRect(0, 0, w, h);

  // Two verse band frames
  ctx.fillStyle = "#16130f";
  ctx.strokeStyle = "#2c261d";
  ctx.lineWidth = 2;
  for (const y of [74, 146, 444]) {
    const bh = y === 444 ? 40 : 60;
    ctx.fillRect(34, y, w - 68, bh);
    ctx.strokeRect(34, y, w - 68, bh);
  }

  // Unlit LED dot matrix across the bands
  ctx.fillStyle = "rgba(255, 190, 120, 0.065)";
  for (let y = 78; y < 205; y += 7) {
    for (let x = 40; x < w - 40; x += 7) {
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return c;
}

function drawLedText(ctx, text, x, y, color, size = 34) {
  ctx.save();
  ctx.font = `800 ${size}px 'Be Vietnam Pro', system-ui, sans-serif`;
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 10;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const ledClock = root.querySelector(".led-clock");
  const rhymeBadge = root.querySelector(".rhyme-badge");
  const rowCeil = root.querySelector(".row-ceil");
  const closingLine = root.querySelector(".closing-line");
  if (!canvas || !ledClock || !rhymeBadge || !rowCeil) throw new Error("Missing Poetry Ticker elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const panel = createLedPanel(W, H);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const lockT = 2.85;
      const scrollP = easeOut(t / lockT);
      const locked = t >= lockT;

      const sec = Math.min(59, Math.floor(t * 2.5));
      ledClock.textContent = `14:45:${String(sec).padStart(2, "0")}`;

      const badgeP = easeOut((t - lockT) / 0.35);
      rhymeBadge.style.opacity = String(badgeP);
      rowCeil.style.borderColor = locked ? "#d66bff" : "#2c261d";
      closingLine.style.opacity = String(easeOut((t - 4.1) / 0.5));

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(panel, 0, 0);

      // Rhyme lock highlight column
      const colX = 562;
      const colW = 142;
      ctx.save();
      ctx.fillStyle = locked ? "rgba(61, 255, 122, 0.14)" : "rgba(61, 255, 122, 0.04)";
      ctx.strokeStyle = locked ? "#3dff7a" : "rgba(61, 255, 122, 0.3)";
      ctx.lineWidth = locked ? 3 : 1.5;
      ctx.fillRect(colX, 70, colW, 140);
      ctx.strokeRect(colX, 70, colW, 140);
      ctx.restore();

      // Scrolling LED verse bands clipping
      ctx.save();
      ctx.beginPath();
      ctx.rect(36, 74, W - 72, 134);
      ctx.clip();

      const x1 = 70 + (1 - scrollP) * 320;
      const x2 = 40 + (1 - scrollP) * -280;
      drawLedText(ctx, "SAVE A LITTLE EVERY ", x1, 105, "#ffb21a", 32);
      drawLedText(ctx, "DAY", x1 + 492, 105, locked ? "#3dff7a" : "#fff1d6", 34);

      drawLedText(ctx, "AND A TRIP IS ON ITS ", x2, 177, "#fff1d6", 32);
      drawLedText(ctx, "WAY", x2 + 522, 177, locked ? "#3dff7a" : "#ffb21a", 34);
      ctx.restore();

      // Bottom continuous amber ticker strip
      ctx.save();
      ctx.beginPath();
      ctx.rect(36, 444, W - 72, 40);
      ctx.clip();
      const stripX = 920 - ((t * 145) % 1400);
      drawLedText(ctx, "POETRY INDEX +7.00%  ·  SIX-EIGHT VERSE  ·  ILLUSTRATIVE VALUES ONLY", stripX, 464, "#ffb21a", 18);
      ctx.restore();

      // Subtle glass reflection
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "rgba(255,255,255,0.04)");
      g.addColorStop(0.5, "rgba(255,255,255,0)");
      g.addColorStop(1, "rgba(255,255,255,0.03)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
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
