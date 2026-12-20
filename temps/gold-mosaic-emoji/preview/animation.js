const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

function buildTiles(w, h) {
  const tiles = [];
  const size = 20;
  const cx = w * 0.5;
  const cy = h * 0.53;
  let idx = 0;
  for (let row = 0; row * size < h + size; row++) {
    const offset = (row % 2) * (size * 0.5);
    for (let col = -1; col * size < w + size; col++) {
      const x = col * size + offset;
      const y = row * size;
      const dx = x - cx;
      const dy = y - cy;
      const dist = Math.hypot(dx, dy);
      const inFace = dist < 118;
      const inBorder = dist >= 118 && dist < 130;

      let color = `hsl(${36 + hash(idx * 7) * 8}, ${65 + hash(idx * 11) * 15}%, ${36 + hash(idx * 13) * 24}%)`;
      if (hash(idx * 19) > 0.93) color = "hsl(46, 90%, 80%)";

      if (inBorder) {
        color = "hsl(30, 40%, 90%)";
      } else if (inFace) {
        // Emoji features: eyes + big happy smile + rosy cheeks
        const inLeftEye = Math.hypot(dx + 38, dy + 22) < 16;
        const inRightEye = Math.hypot(dx - 38, dy + 22) < 16;
        const inCheek = Math.hypot(dx + 66, dy - 14) < 18 || Math.hypot(dx - 66, dy - 14) < 18;
        const inMouth = dy > 18 && dy < 68 && Math.abs(dx) < 58 && dist > 20;
        if (inLeftEye || inRightEye) color = "hsl(25, 70%, 24%)";
        else if (inMouth) color = "hsl(355, 82%, 48%)";
        else if (inCheek) color = "hsl(12, 90%, 68%)";
        else color = `hsl(${50 + hash(idx * 23) * 5}, 96%, ${54 + hash(idx * 29) * 14}%)`;
      }

      tiles.push({
        x, y, size: size - 2.5,
        rot: (hash(idx * 31) - 0.5) * 0.08,
        dist,
        inFace: inFace || inBorder,
        delay: (dist / 360) * 1.1 + hash(idx * 37) * 0.25,
        color,
        seed: idx,
      });
      idx++;
    }
  }
  return tiles;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const countPill = root.querySelector(".count-pill");
  const closingBand = root.querySelector(".closing-band");
  if (!canvas || !countPill || !closingBand) throw new Error("Missing Gold Mosaic elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cx = W * 0.5;
  const cy = H * 0.53;
  const tiles = buildTiles(W, H);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const pillP = easeOutBack((t - 3.6) / 0.45);
      countPill.style.opacity = String(clamp01((t - 3.6) / 0.25));
      countPill.style.transform = `translateX(-50%) scale(${0.7 + 0.3 * pillP})`;
      closingBand.style.opacity = String(easeOut((t - 4.3) / 0.5));

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#24180c";
      ctx.fillRect(0, 0, W, H);

      // Radiant cream-gold light behind fallen tiles
      const lightP = Math.sin(clamp01(t / 3.4) * Math.PI);
      if (lightP > 0.01) {
        const lg = ctx.createRadialGradient(cx, cy, 10, cx, cy, 240);
        lg.addColorStop(0, `rgba(255, 240, 195, ${0.9 * lightP})`);
        lg.addColorStop(0.5, `rgba(255, 200, 95, ${0.45 * lightP})`);
        lg.addColorStop(1, "rgba(255, 200, 95, 0)");
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, W, H);
      }

      // Tesserae fall away (0.3s-1.8s) then fly back & assemble emoji (2.2s-4.0s)
      for (const tile of tiles) {
        let tx = tile.x;
        let ty = tile.y;
        let sc = 1;
        let rot = tile.rot;
        let alpha = 1;

        if (tile.inFace) {
          const flyOut = easeOut((t - 0.35 - tile.delay * 0.35) / 0.75);
          const flyBack = easeOutBack((t - 2.15 - tile.delay * 0.45) / 0.85);
          const away = flyOut * (1 - flyBack);
          if (away > 0.01) {
            ty += away * 220;
            tx += (hash(tile.seed * 41) - 0.5) * 90 * away;
            sc = 1 + away * 0.25;
            rot += away * (hash(tile.seed * 43) - 0.5) * 2.2;
            alpha = 1 - away * 0.75;
          }
        }

        if (alpha <= 0.02) continue;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(tx, ty);
        ctx.rotate(rot);
        ctx.scale(sc, sc);
        ctx.fillStyle = tile.color;
        ctx.fillRect(-tile.size * 0.5, -tile.size * 0.5, tile.size, tile.size);

        // Glass tessera diagonal sheen
        const g = ctx.createLinearGradient(-tile.size * 0.5, -tile.size * 0.5, tile.size * 0.5, tile.size * 0.5);
        g.addColorStop(0, "rgba(255,255,255,0.28)");
        g.addColorStop(1, "rgba(0,0,0,0.2)");
        ctx.fillStyle = g;
        ctx.fillRect(-tile.size * 0.5, -tile.size * 0.5, tile.size, tile.size);
        ctx.restore();
      }

      // 4-point sparkles
      for (let i = 0; i < 6; i++) {
        const sx = 180 + hash(i * 53) * 600;
        const sy = 140 + hash(i * 61) * 300;
        const tw = Math.pow(0.5 + 0.5 * Math.sin(t * 4 + i * 1.7), 10);
        if (tw < 0.08) continue;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.fillStyle = `rgba(255, 252, 230, ${tw})`;
        const r = 14 * tw;
        ctx.beginPath();
        ctx.moveTo(0, -r); ctx.lineTo(r * 0.24, -r * 0.24);
        ctx.lineTo(r, 0); ctx.lineTo(r * 0.24, r * 0.24);
        ctx.lineTo(0, r); ctx.lineTo(-r * 0.24, r * 0.24);
        ctx.lineTo(-r, 0); ctx.lineTo(-r * 0.24, -r * 0.24);
        ctx.closePath();
        ctx.fill();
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
