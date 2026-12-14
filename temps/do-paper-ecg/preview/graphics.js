const seeded = (i) => {
  const v = Math.sin(i * 189.13 + 17.53) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  // Ivory do paper + vignette
  octx.fillStyle = "#efe6d2";
  octx.fillRect(0, 0, off.width, off.height);
  const vig = octx.createRadialGradient(480, 270, 180, 480, 270, 560);
  vig.addColorStop(0, "rgba(110, 80, 45, 0)");
  vig.addColorStop(1, "rgba(110, 80, 45, 0.25)");
  octx.fillStyle = vig;
  octx.fillRect(0, 0, off.width, off.height);

  // Short brown/white fibers + long blue/red vessel fibers
  for (let i = 0; i < 650; i++) {
    const x = seeded(i) * off.width;
    const y = seeded(i + 900) * off.height;
    const len = 12 + seeded(i + 1800) * 28;
    const ang = seeded(i + 2700) * Math.PI;
    octx.strokeStyle = i % 4 === 0 ? "rgba(255, 252, 240, 0.45)" : "rgba(150, 118, 78, 0.18)";
    octx.lineWidth = 0.9;
    octx.beginPath();
    octx.moveTo(x, y);
    octx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    octx.stroke();
  }
  for (let i = 0; i < 24; i++) {
    const x = seeded(i + 4000) * off.width;
    const y = seeded(i + 4100) * off.height;
    octx.strokeStyle = i % 2 === 0 ? "rgba(52, 86, 140, 0.38)" : "rgba(176, 44, 36, 0.35)";
    octx.lineWidth = 1.2;
    octx.beginPath();
    octx.moveTo(x, y);
    octx.quadraticCurveTo(x + 60, y + (seeded(i + 4200) - 0.5) * 60, x + 130, y + (seeded(i + 4300) - 0.5) * 40);
    octx.stroke();
  }

  // Faint red ECG grid in lower band
  for (let x = 36; x < off.width - 36; x += 36) {
    octx.strokeStyle = x % 180 === 0 ? "rgba(168, 40, 30, 0.18)" : "rgba(168, 40, 30, 0.08)";
    octx.lineWidth = 1;
    octx.beginPath(); octx.moveTo(x, 160); octx.lineTo(x, 480); octx.stroke();
  }
  for (let y = 160; y <= 480; y += 36) {
    octx.strokeStyle = (y - 160) % 180 === 0 ? "rgba(168, 40, 30, 0.18)" : "rgba(168, 40, 30, 0.08)";
    octx.beginPath(); octx.moveTo(36, y); octx.lineTo(924, y); octx.stroke();
  }

  // ECG waveform keypoints
  const pts = [
    [60, 340], [180, 340], [210, 310], [230, 365], [250, 260], [275, 340],
    [390, 340], [420, 305], [440, 370], [460, 245], [485, 340],
    [590, 340], [615, 375], [640, 145], [668, 365], [695, 340],
    [800, 340], [825, 315], [845, 355], [865, 290], [900, 340],
  ];

  return {
    render(seconds, { traceP, tearP, stitchP }) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0);

      // Draw ECG trace up to traceP
      const maxX = 60 + traceP * 840;
      ctx.save();
      ctx.strokeStyle = "#1c1612";
      ctx.lineWidth = 3.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < pts.length - 1; i++) {
        const [x1, y1] = pts[i];
        const [x2, y2] = pts[i + 1];
        if (x1 > maxX) break;
        if (!started) { ctx.moveTo(x1, y1); started = true; }
        if (x2 <= maxX) {
          ctx.lineTo(x2, y2);
        } else {
          const u = (maxX - x1) / (x2 - x1);
          ctx.lineTo(maxX, y1 + (y2 - y1) * u);
        }
      }
      ctx.stroke();

      // Beat badges
      ctx.font = "700 11px monospace";
      ctx.fillStyle = "#34568c";
      if (maxX > 260) ctx.fillText("WEEK 1 · 40", 215, 242);
      if (maxX > 470) ctx.fillText("WEEK 2 · 55", 425, 226);
      if (maxX > 650) {
        ctx.fillStyle = "#b02c24";
        ctx.fillText("PEAK 98 · OVER LIMIT", 585, 130);
      }
      if (maxX > 870) {
        ctx.fillStyle = "#2e6a5a";
        ctx.fillText("RECOVER · 35", 815, 272);
      }

      // Golden paper tear at peak (640, 145..260) + red stitches
      if (tearP > 0.02) {
        const gap = 14 * tearP * (1 - stitchP * 0.72);
        ctx.fillStyle = "#f2c860";
        ctx.beginPath();
        ctx.moveTo(640, 140);
        ctx.lineTo(640 + gap, 200);
        ctx.lineTo(640, 265);
        ctx.lineTo(640 - gap, 200);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#5c462c";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Red thread stitches closing the tear
        if (stitchP > 0.05) {
          ctx.strokeStyle = "#b02c24";
          ctx.lineWidth = 2.5;
          const stitches = Math.floor(stitchP * 5);
          for (let s = 0; s < stitches; s++) {
            const sy = 165 + s * 20;
            ctx.beginPath();
            ctx.moveTo(628, sy - 6);
            ctx.lineTo(652, sy + 6);
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    },
    dispose() {
      off.width = 0;
      off.height = 0;
    },
  };
}
