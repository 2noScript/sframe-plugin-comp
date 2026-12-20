const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOutExpo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
};

function createPaperCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#f2ece0";
  ctx.fillRect(0, 0, w, h);

  // Faint red column ruling
  ctx.strokeStyle = "rgba(200, 35, 30, 0.08)";
  ctx.lineWidth = 1;
  for (let x = 90; x < w; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Mottled patches + rice paper fibers
  for (let i = 0; i < 45; i++) {
    const x = hash(i * 7) * w;
    const y = hash(i * 13) * h;
    const r = 30 + hash(i * 19) * 80;
    const g = ctx.createRadialGradient(x, y, 2, x, y, r);
    g.addColorStop(0, "rgba(150, 134, 110, 0.08)");
    g.addColorStop(1, "rgba(150, 134, 110, 0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(95, 82, 65, 0.14)";
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 110; i++) {
    const x = hash(i * 31) * w;
    const y = hash(i * 41) * h;
    const a = hash(i * 53) * Math.PI * 2;
    const len = 8 + hash(i * 61) * 16;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(a + 0.4) * len * 0.5,
      y + Math.sin(a + 0.4) * len * 0.5,
      x + Math.cos(a) * len,
      y + Math.sin(a) * len
    );
    ctx.stroke();
  }
  return c;
}

function createInkDigitCanvas(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0c0a09";
  ctx.font = "900 220px 'Anton', Impact, Georgia, serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("3", w * 0.5, h * 0.52);

  // Dry-brush horizontal streaks inside the digit
  ctx.globalCompositeOperation = "source-atop";
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = i % 3 === 0 ? "rgba(75, 68, 60, 0.45)" : "rgba(35, 30, 26, 0.35)";
    const y = hash(i * 17) * h;
    const bw = 20 + hash(i * 23) * 90;
    const bx = hash(i * 29) * w;
    ctx.fillRect(bx, y, bw, 1.5 + hash(i * 37) * 2);
  }
  ctx.globalCompositeOperation = "source-over";
  return c;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const hud = root.querySelector(".comp-hud");
  const scoreboard = root.querySelector(".scoreboard");
  const sbClock = root.querySelector(".sb-clock");
  const sbFill = root.querySelector(".sb-fill");
  const sbDigit = root.querySelector(".sb-digit");
  const liveDot = root.querySelector(".live-dot");
  const stampBox = root.querySelector(".stamp-box");
  if (!canvas || !hud || !scoreboard) throw new Error("Missing Ink Scoreboard elements");

  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const paper = createPaperCanvas(W, H);
  const inkDigit = createInkDigitCanvas(260, 260);

  const streaks = Array.from({ length: 48 }, (_, i) => ({
    angle: (i / 48) * Math.PI * 2 + (hash(i * 11) - 0.5) * 0.2,
    len: 45 + hash(i * 17) * 140,
    width: 2 + hash(i * 23) * 7,
  }));

  const dots = Array.from({ length: 95 }, (_, i) => ({
    angle: hash(i * 43) * Math.PI * 2,
    dist: 30 + hash(i * 59) * 185,
    r: 1.5 + hash(i * 67) * 5.5,
  }));

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const slideP = easeOutExpo(t / 0.55);
      scoreboard.style.transform = `translateX(${(1 - slideP) * -120}px)`;
      scoreboard.style.opacity = String(clamp01(t / 0.25));

      const streamP = clamp01((t - 3.3) / 0.7);
      const clockSec = streamP >= 1 ? 47 : 44 + Math.min(3, Math.floor(t * 0.9));
      sbClock.textContent = `89:${String(clockSec).padStart(2, "0")}`;
      liveDot.style.opacity = Math.sin(t * 7) > 0 ? "1" : "0.25";

      const fillP = easeOut((t - 3.7) / 0.45);
      sbFill.style.height = `${fillP * 100}%`;
      sbDigit.style.opacity = String(fillP);

      const stampP = easeOutExpo((t - 4.35) / 0.25);
      stampBox.style.opacity = String(stampP);
      stampBox.style.transform = `rotate(-8deg) scale(${1.45 - 0.45 * stampP})`;

      // Impact shake at t = 2.6s
      const shakeT = t >= 2.6 && t < 2.85 ? Math.sin((t - 2.6) * 85) * (1 - (t - 2.6) / 0.25) * 7 : 0;
      hud.style.transform = `translate(${shakeT}px, ${shakeT * 0.6}px)`;

      ctx.clearRect(0, 0, W, H);
      ctx.save();
      ctx.translate(shakeT, shakeT * 0.6);
      ctx.drawImage(paper, 0, 0);

      const cx = 485;
      const cy = 365;

      // Falling ink drop (1.8s -> 2.6s)
      if (t >= 1.6 && t < 2.6) {
        const dropP = Math.pow((t - 1.6) / 1.0, 2);
        const dy = 140 + dropP * (cy - 140);
        ctx.fillStyle = "rgba(12, 10, 9, 0.18)";
        ctx.beginPath();
        ctx.ellipse(cx, cy + 12, 6 + dropP * 14, 3 + dropP * 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#0c0a09";
        ctx.beginPath();
        ctx.ellipse(cx, dy, 9, 14 + dropP * 8, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Ink burst (t >= 2.6s)
      if (t >= 2.6) {
        const burstP = easeOutExpo((t - 2.6) / 0.45);
        const creep = 1 + Math.min(0.06, (t - 2.6) * 0.015);

        // Radiating streaks
        ctx.fillStyle = "#0c0a09";
        for (const s of streaks) {
          const l = s.len * burstP * creep;
          const x2 = cx + Math.cos(s.angle) * l;
          const y2 = cy + Math.sin(s.angle) * l;
          const nx = -Math.sin(s.angle) * s.width;
          const ny = Math.cos(s.angle) * s.width;
          ctx.beginPath();
          ctx.moveTo(cx + nx, cy + ny);
          ctx.lineTo(x2, y2);
          ctx.lineTo(cx - nx, cy - ny);
          ctx.closePath();
          ctx.fill();
        }

        // Ink droplets
        for (const d of dots) {
          const dist = d.dist * burstP;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(d.angle) * dist, cy + Math.sin(d.angle) * dist, d.r * burstP, 0, Math.PI * 2);
          ctx.fill();
        }

        // Giant dry-brushed India ink number masked by burst radius
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, 150 * burstP, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(inkDigit, cx - 130, cy - 130);
        ctx.restore();

        // Ink stream flowing up to Score A cell
        if (t >= 3.25) {
          const sp = easeOut((t - 3.25) / 0.65);
          ctx.save();
          ctx.strokeStyle = "#0c0a09";
          ctx.lineWidth = 10;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(cx - 8, cy - 82);
          ctx.quadraticCurveTo(cx - 48, 250, 442, 184);
          ctx.setLineDash([220]);
          ctx.lineDashOffset = 220 * (1 - sp);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Stray red ink drops near stamp
      if (stampP > 0.2) {
        ctx.fillStyle = "#d42a25";
        for (const [rx, ry, rr] of [[780, 465, 4], [895, 445, 5], [872, 498, 3]]) {
          ctx.beginPath();
          ctx.arc(rx, ry, rr * stampP, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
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
