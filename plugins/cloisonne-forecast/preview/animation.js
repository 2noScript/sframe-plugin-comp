const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};
const easeInOut = (t) => {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
};
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

const PALETTE = ["#26B2A8", "#1A4AAA", "#0E2660", "#F5BE28", "#D63A22", "#409648", "#ECE8D6"];

function buildEnamelCells(w, h) {
  const cx = w * 0.5;
  const cy = h * 0.82;
  const cells = [];

  // Rosette rings at bottom center
  const rings = [
    { r0: 0, r1: 28, count: 1, colors: ["#D63A22"] },
    { r0: 28, r1: 68, count: 8, colors: ["#F5BE28"] },
    { r0: 68, r1: 118, count: 12, colors: ["#D63A22", "#F5BE28"] },
    { r0: 118, r1: 175, count: 16, colors: ["#409648", "#26B2A8"] },
  ];
  for (const ring of rings) {
    for (let i = 0; i < ring.count; i++) {
      const a0 = (i / ring.count) * Math.PI * 2 - Math.PI / 2;
      const a1 = ((i + 1) / ring.count) * Math.PI * 2 - Math.PI / 2;
      const am = (a0 + a1) * 0.5;
      const rm = (ring.r0 + ring.r1) * 0.5;
      cells.push({
        type: "arc",
        cx,
        cy,
        r0: ring.r0,
        r1: ring.r1,
        a0,
        a1,
        px: cx + Math.cos(am) * rm,
        py: cy + Math.sin(am) * rm,
        color: ring.colors[i % ring.colors.length],
        dist: rm / 360,
      });
    }
  }

  // Symmetric sky & mid enamel polygons
  const cols = 12;
  const rows = 6;
  const pts = [];
  for (let r = 0; r <= rows; r++) {
    const rowPts = [];
    for (let c = 0; c <= cols; c++) {
      const mirror = c <= cols / 2 ? c : cols - c;
      const jx = (c === 0 || c === cols || c === cols / 2) ? 0 : (hash(r * 31 + mirror * 17) - 0.5) * 32;
      const jy = (r === 0 || r === rows) ? 0 : (hash(r * 53 + mirror * 11) - 0.5) * 26;
      const sx = c <= cols / 2 ? jx : -jx;
      rowPts.push({
        x: (c / cols) * w + sx,
        y: (r / rows) * (h * 0.78) + jy,
      });
    }
    pts.push(rowPts);
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const mirror = c < cols / 2 ? c : cols - 1 - c;
      const p0 = pts[r][c];
      const p1 = pts[r][c + 1];
      const p2 = pts[r + 1][c + 1];
      const p3 = pts[r + 1][c];
      const mx = (p0.x + p1.x + p2.x + p3.x) * 0.25;
      const my = (p0.y + p1.y + p2.y + p3.y) * 0.25;
      const zonePool = my < h * 0.35
        ? ["#0E2660", "#1A4AAA", "#26B2A8", "#0E2660"]
        : ["#26B2A8", "#1A4AAA", "#ECE8D6", "#F5BE28", "#409648"];
      const color = zonePool[Math.floor(hash(r * 19 + mirror * 23) * zonePool.length)];
      cells.push({
        type: "poly",
        pts: [p0, p1, p2, p3],
        px: mx,
        py: my,
        color,
        dist: Math.hypot(mx - cx, my - cy) / 560,
      });
    }
  }
  return cells;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function drawWeatherIcon(ctx, kind, cx, cy, size) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.strokeStyle = "#1d140c";
  if (kind === "sun") {
    ctx.fillStyle = "#FFE27A";
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.36, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * size * 0.48, Math.sin(a) * size * 0.48);
      ctx.lineTo(Math.cos(a) * size * 0.66, Math.sin(a) * size * 0.66);
      ctx.strokeStyle = "#FFE27A";
      ctx.stroke();
    }
  } else if (kind === "wind") {
    ctx.strokeStyle = "#FFF7DE";
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(-size * 0.55, i * 8);
      ctx.quadraticCurveTo(0, i * 8 - 5, size * 0.45, i * 8);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = "#ECE8D6";
    ctx.beginPath();
    ctx.arc(-8, -2, 11, 0, Math.PI * 2);
    ctx.arc(6, -6, 14, 0, Math.PI * 2);
    ctx.arc(16, 0, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "#8FE3D6";
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 11, 12);
      ctx.lineTo(i * 11 - 3, 21);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawCard(ctx, card, t, fireP) {
  const { x, y, w, h, tilt, label, num, sub, icon, colors, isMain } = card;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(1 - Math.abs(tilt) * 0.14, 1);
  ctx.rotate(tilt * 0.08);

  // Drop shadow
  ctx.save();
  ctx.fillStyle = "rgba(3, 10, 30, 0.55)";
  drawRoundedRect(ctx, -w / 2 + 6, -h / 2 + 12, w, h, 18);
  ctx.fill();
  ctx.restore();

  // Clip face
  drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 18);
  ctx.save();
  ctx.clip();

  const paintFace = (palette) => {
    const g = ctx.createRadialGradient(0, -h * 0.18, 10, 0, 0, h * 0.85);
    g.addColorStop(0, palette[0]);
    g.addColorStop(0.6, palette[1]);
    g.addColorStop(1, palette[2]);
    ctx.fillStyle = g;
    ctx.fillRect(-w / 2, -h / 2, w, h);

    // Glass gloss
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.beginPath();
    ctx.ellipse(-w * 0.15, -h * 0.35, w * 0.7, h * 0.25, -0.25, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#FFF7DE";
    ctx.textAlign = "center";
    ctx.font = "800 12px 'Be Vietnam Pro', system-ui, sans-serif";
    ctx.fillText(label, 0, -h * 0.28);

    drawWeatherIcon(ctx, icon, 0, -h * 0.05, isMain ? 28 : 22);

    const bounce = isMain && fireP > 0.7 ? 1 + Math.sin(clamp01((fireP - 0.7) / 0.3) * Math.PI) * 0.09 : 1;
    ctx.save();
    ctx.scale(bounce, bounce);
    ctx.font = `700 ${isMain ? 40 : 30}px Georgia, serif`;
    ctx.fillStyle = "#FFF7DE";
    ctx.fillText(num, 0, h * 0.27);
    ctx.restore();

    ctx.font = "700 11px 'Be Vietnam Pro', system-ui, sans-serif";
    ctx.fillStyle = "rgba(255, 247, 222, 0.88)";
    ctx.fillText(sub, 0, h * 0.4);
  };

  if (!isMain || fireP <= 0) {
    paintFace(isMain ? ["#C9C9C9", "#6B6B6B", "#3A3A3A"] : colors);
  } else if (fireP >= 1) {
    paintFace(colors);
  } else {
    paintFace(["#C9C9C9", "#6B6B6B", "#3A3A3A"]);
    ctx.save();
    const sweepX = -w * 0.9 + fireP * w * 1.9;
    ctx.beginPath();
    ctx.moveTo(-w, -h);
    ctx.lineTo(sweepX, -h);
    ctx.lineTo(sweepX - 55, h);
    ctx.lineTo(-w, h);
    ctx.closePath();
    ctx.clip();
    paintFace(colors);
    ctx.restore();

    // Diagonal firing flame streak
    ctx.save();
    ctx.strokeStyle = "rgba(255, 179, 71, 0.85)";
    ctx.lineWidth = 18;
    ctx.beginPath();
    ctx.moveTo(sweepX + 8, -h * 0.6);
    ctx.lineTo(sweepX - 50, h * 0.6);
    ctx.stroke();
    ctx.strokeStyle = "#FFF6D0";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();

  // Gold wire border
  ctx.lineWidth = isMain ? 5 : 4;
  ctx.strokeStyle = isMain && fireP > 0.2 ? "#FFE694" : "#E2B955";
  drawRoundedRect(ctx, -w / 2, -h / 2, w, h, 18);
  ctx.stroke();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const titleBox = root.querySelector(".title-box");
  const captionPill = root.querySelector(".caption-pill");
  if (!canvas || !titleBox || !captionPill) throw new Error("Missing Cloisonne DOM elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const cells = buildEnamelCells(W, H);

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const spreadP = easeOut(t / 1.1);
      const streamFront = t >= 3.0 ? easeInOut((t - 3.0) / 1.1) : -1;
      const fireP = t >= 3.6 ? easeInOut((t - 3.6) / 0.85) : 0;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#06173a";
      ctx.fillRect(0, 0, W, H);

      // Draw enamel cells + gold cloisonne wire
      for (const cell of cells) {
        if (cell.dist > spreadP * 1.15) continue;
        ctx.save();
        if (cell.type === "arc") {
          ctx.beginPath();
          ctx.arc(cell.cx, cell.cy, cell.r1, cell.a0, cell.a1);
          ctx.arc(cell.cx, cell.cy, Math.max(0.5, cell.r0), cell.a1, cell.a0, true);
          ctx.closePath();
        } else {
          ctx.beginPath();
          ctx.moveTo(cell.pts[0].x, cell.pts[0].y);
          for (let i = 1; i < cell.pts.length; i++) ctx.lineTo(cell.pts[i].x, cell.pts[i].y);
          ctx.closePath();
        }
        ctx.fillStyle = cell.color;
        ctx.fill();

        // Enamel depth shading
        const g = ctx.createRadialGradient(cell.px, cell.py, 2, cell.px, cell.py, 62);
        g.addColorStop(0, "rgba(255,255,255,0.18)");
        g.addColorStop(1, "rgba(3,10,30,0.34)");
        ctx.fillStyle = g;
        ctx.fill();

        // Gold wire rim + bright ridge + light stream
        const lit = streamFront >= 0 ? Math.max(0, 1 - Math.abs(cell.dist - streamFront) * 5.2) : 0;
        ctx.strokeStyle = "#6B4A10";
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.strokeStyle = lit > 0.15 ? "#FFF6D0" : "#C89632";
        ctx.lineWidth = 3 + lit * 2;
        ctx.stroke();
        ctx.strokeStyle = "#F6DC8C";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.restore();
      }

      // Diagonal glass gloss band
      const glossX = ((t / 6) % 1) * (W + 300) - 150;
      const gloss = ctx.createLinearGradient(glossX - 90, 0, glossX + 90, H);
      gloss.addColorStop(0, "rgba(255,255,255,0)");
      gloss.addColorStop(0.5, "rgba(255,255,255,0.12)");
      gloss.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gloss;
      ctx.fillRect(0, 0, W, H);

      // Night-blue vignette
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, H * 0.28, W * 0.5, H * 0.5, W * 0.65);
      vig.addColorStop(0, "rgba(3,10,30,0)");
      vig.addColorStop(1, "rgba(3,10,30,0.58)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // Title box entrance
      const titleP = easeOut(t / 0.8);
      titleBox.style.opacity = String(titleP);
      titleBox.style.transform = `translateX(-50%) translateY(${(1 - titleP) * -18}px)`;

      // Cards + dashed anchor lines
      const cards = [
        {
          x: 205, y: 318 + Math.sin(t * 2.1) * 5, w: 148, h: 178, tilt: -0.45,
          label: "MON", num: "31°", sub: "SUNNY", icon: "sun",
          colors: ["#FFE27A", "#F2A81D", "#C86D0C"], isMain: false, appear: 1.1,
        },
        {
          x: 755, y: 318 + Math.sin(t * 2.1 + 2.1) * 5, w: 148, h: 178, tilt: 0.45,
          label: "TUE", num: "14", sub: "BREEZE", icon: "wind",
          colors: ["#8FE3D6", "#2AA598", "#0F6A66"], isMain: false, appear: 1.45,
        },
        {
          x: 480, y: 304 + Math.sin(t * 1.9 + 1.0) * 6, w: 186, h: 214, tilt: 0,
          label: "TODAY", num: "24°", sub: "SHOWERS", icon: "rain",
          colors: ["#4AA8FF", "#1446B8", "#0A2470"], isMain: true, appear: 2.0,
        },
      ];

      for (const c of cards) {
        const pop = easeOutBack((t - c.appear) / 0.55);
        if (pop <= 0.01) continue;
        // Anchor line to rosette
        ctx.save();
        ctx.strokeStyle = "rgba(255, 240, 190, 0.72)";
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(c.x, c.y + c.h * 0.5);
        ctx.lineTo(480 + (c.x - 480) * 0.35, 445);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = "#FFF6D0";
        ctx.beginPath();
        ctx.arc(480 + (c.x - 480) * 0.35, 445, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        ctx.save();
        ctx.translate(c.x, c.y + (1 - pop) * 70);
        ctx.scale(pop, pop);
        drawCard(ctx, { ...c, x: 0, y: 0 }, t, fireP);
        ctx.restore();
      }

      // Sparkles
      for (let i = 0; i < 8; i++) {
        const sx = 120 + hash(i * 13) * 720;
        const sy = 140 + hash(i * 29) * 320;
        const tw = Math.pow(0.5 + 0.5 * Math.sin(t * 4.5 + i * 1.9), 8);
        if (tw < 0.05) continue;
        ctx.save();
        ctx.translate(sx, sy);
        ctx.fillStyle = `rgba(255, 248, 214, ${tw * 0.9})`;
        const s = 9 * tw;
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.lineTo(s * 0.25, -s * 0.25);
        ctx.lineTo(s, 0); ctx.lineTo(s * 0.25, s * 0.25);
        ctx.lineTo(0, s); ctx.lineTo(-s * 0.25, s * 0.25);
        ctx.lineTo(-s, 0); ctx.lineTo(-s * 0.25, -s * 0.25);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      const capP = easeOut((t - 4.4) / 0.45);
      captionPill.style.opacity = String(capP);
      captionPill.style.transform = `translateX(-50%) translateY(${(1 - capP) * 10}px)`;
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
