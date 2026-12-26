const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function createCosmicRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const CX = W * 0.5;
  const CY = H * 0.52;

  const stars = Array.from({ length: 120 }, (_, i) => ({
    x: rand(i * 3 + 1) * W,
    y: rand(i * 3 + 2) * H,
    r: 0.7 + rand(i * 3 + 3) * 1.8,
    phase: rand(i * 7) * Math.PI * 2,
  }));

  const spiralPts = Array.from({ length: 240 }, (_, i) => {
    const arm = i % 3;
    const t = i / 240;
    const angle = arm * ((Math.PI * 2) / 3) + t * 5.2 + (rand(i * 5) - 0.5) * 0.45;
    const radius = 14 + t * 190;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.56,
      r: 1.0 + (1 - t) * 2.2,
      tint: rand(i * 11) > 0.35 ? "#8f84f0" : "#ffffff",
    };
  });

  function drawYouPin(x, y, pulse) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(224, 58, 62, 0.35)";
    ctx.beginPath();
    ctx.arc(0, 0, 10 + pulse * 5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffc94d";
    ctx.beginPath();
    ctx.arc(0, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -14);
    ctx.fillStyle = "#e03a3e";
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(-6, 0);
    ctx.lineTo(6, 0);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.roundRect(-24, -22, 48, 22, 11);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 11px Montserrat, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("YOU", 0, -11);
    ctx.restore();
  }

  function drawBoyAndHill(scale, seconds) {
    if (scale < 0.04) return;
    ctx.save();
    ctx.translate(CX, CY + 46);
    ctx.scale(scale, scale);
    ctx.globalAlpha = clamp((scale - 0.04) / 0.18);

    // Grassy hill
    const hillGrad = ctx.createLinearGradient(0, -40, 0, 220);
    hillGrad.addColorStop(0, "#7ed957");
    hillGrad.addColorStop(1, "#3e9b4f");
    ctx.fillStyle = hillGrad;
    ctx.beginPath();
    ctx.ellipse(0, 120, 440, 150, 0, Math.PI, Math.PI * 2);
    ctx.fill();

    // Cute houses on side slope
    [
      { x: -165, y: 12, w: 42, h: 32, roof: "#e5484d", wall: "#f4ede2" },
      { x: 145, y: 18, w: 38, h: 28, roof: "#f5a93b", wall: "#efe5d5" },
    ].forEach((h) => {
      ctx.fillStyle = h.wall;
      ctx.fillRect(h.x, h.y, h.w, h.h);
      ctx.fillStyle = h.roof;
      ctx.beginPath();
      ctx.moveTo(h.x - 5, h.y);
      ctx.lineTo(h.x + h.w / 2, h.y - 20);
      ctx.lineTo(h.x + h.w + 5, h.y);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffc94d";
      ctx.fillRect(h.x + 10, h.y + 10, 9, 9);
    });

    // Chibi boy in jade shirt & red knit cap
    const sway = Math.sin(seconds * 2.8) * 1.5;
    ctx.save();
    ctx.translate(-12, -32 + sway * 0.4);
    // Legs
    ctx.fillStyle = "#2b3048";
    ctx.fillRect(-11, 20, 8, 16);
    ctx.fillRect(3, 20, 8, 16);
    // Jade shirt
    ctx.fillStyle = "#2ec4a6";
    ctx.beginPath();
    ctx.roundRect(-16, -4, 32, 27, 9);
    ctx.fill();
    // Head
    ctx.fillStyle = "#ffd9b8";
    ctx.beginPath();
    ctx.arc(0, -22, 18, 0, Math.PI * 2);
    ctx.fill();
    // Cheeks & eyes
    ctx.fillStyle = "#ff8a96";
    ctx.beginPath();
    ctx.arc(-9, -18, 3.2, 0, Math.PI * 2);
    ctx.arc(9, -18, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1c1b45";
    ctx.beginPath();
    ctx.arc(-6, -23, 2.2, 0, Math.PI * 2);
    ctx.arc(6, -23, 2.2, 0, Math.PI * 2);
    ctx.fill();
    // Red knit cap & yellow pompom
    ctx.fillStyle = "#e5484d";
    ctx.beginPath();
    ctx.arc(0, -27, 18.5, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#f5c542";
    ctx.beginPath();
    ctx.arc(0, -47, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Telescope
    ctx.strokeStyle = "#d9d4f2";
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(26, -18);
    ctx.lineTo(14, 6);
    ctx.moveTo(26, -18);
    ctx.lineTo(38, 6);
    ctx.stroke();
    ctx.save();
    ctx.translate(26, -22);
    ctx.rotate(-0.45);
    ctx.fillStyle = "#f4f6fa";
    ctx.fillRect(-16, -5, 36, 10);
    ctx.fillStyle = "#e5484d";
    ctx.fillRect(10, -5.5, 8, 11);
    ctx.restore();

    ctx.restore();
  }

  function drawEarth(exp) {
    // Visible between exp 3.5 and 10.5
    const alpha = clamp(1 - Math.abs(exp - 6.5) / 4.0);
    if (alpha <= 0.01) return;
    const radius = Math.pow(10, (6.5 - exp) * 0.42) * 115;
    if (radius < 2 || radius > 900) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(CX, CY);

    // Atmosphere glow
    const atm = ctx.createRadialGradient(0, 0, radius * 0.85, 0, 0, radius * 1.35);
    atm.addColorStop(0, "rgba(127, 227, 232, 0.35)");
    atm.addColorStop(1, "rgba(127, 227, 232, 0)");
    ctx.fillStyle = atm;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.35, 0, Math.PI * 2);
    ctx.fill();

    // Ocean sphere
    ctx.fillStyle = "#2bb3c0";
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // Continents clipped
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#6fd469";
    ctx.beginPath();
    ctx.ellipse(-radius * 0.25, -radius * 0.12, radius * 0.38, radius * 0.28, 0.3, 0, Math.PI * 2);
    ctx.ellipse(radius * 0.32, radius * 0.2, radius * 0.28, radius * 0.32, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    ctx.beginPath();
    ctx.ellipse(-radius * 0.1, -radius * 0.45, radius * 0.45, radius * 0.09, 0.1, 0, Math.PI * 2);
    ctx.ellipse(radius * 0.18, radius * 0.36, radius * 0.38, radius * 0.08, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function drawSolarSystem(exp, seconds) {
    const alpha = clamp(1 - Math.abs(exp - 13.0) / 4.2);
    if (alpha <= 0.01) return;
    const scale = Math.pow(10, (13.0 - exp) * 0.32);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(CX, CY);

    // Sun glow
    const sunR = clamp(24 * scale, 4, 110);
    const sunGrad = ctx.createRadialGradient(0, 0, sunR * 0.2, 0, 0, sunR * 2.4);
    sunGrad.addColorStop(0, "#fff4c2");
    sunGrad.addColorStop(0.4, "#ffd45c");
    sunGrad.addColorStop(1, "rgba(255, 212, 92, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(0, 0, sunR * 2.4, 0, Math.PI * 2);
    ctx.fill();

    // Orbits & planets
    [52, 86, 128, 178].forEach((r, idx) => {
      const rr = r * scale;
      if (rr < 8 || rr > 500) return;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, rr, rr * 0.56, 0, 0, Math.PI * 2);
      ctx.stroke();

      const ang = seconds * (0.8 - idx * 0.15) + idx * 1.4;
      const px = Math.cos(ang) * rr;
      const py = Math.sin(ang) * rr * 0.56;
      ctx.fillStyle = ["#e0893a", "#2bb3c0", "#e5484d", "#b7b2f0"][idx];
      ctx.beginPath();
      ctx.arc(px, py, clamp(4.5 * scale, 2, 10), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawGalaxyAndWeb(exp, seconds) {
    const galAlpha = clamp(1 - Math.abs(exp - 20.5) / 4.5);
    if (galAlpha > 0.01) {
      const scale = clamp(Math.pow(10, (20.5 - exp) * 0.24), 0.18, 2.2);
      ctx.save();
      ctx.globalAlpha = galAlpha;
      ctx.translate(CX, CY);
      ctx.rotate(seconds * 0.14);
      ctx.scale(scale, scale);
      const core = ctx.createRadialGradient(0, 0, 4, 0, 0, 120);
      core.addColorStop(0, "rgba(255, 244, 210, 0.85)");
      core.addColorStop(0.4, "rgba(143, 132, 240, 0.35)");
      core.addColorStop(1, "rgba(143, 132, 240, 0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 120, 0, Math.PI * 2);
      ctx.fill();

      for (const pt of spiralPts) {
        ctx.fillStyle = pt.tint;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const webAlpha = clamp((exp - 21.0) / 3.0);
    if (webAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = webAlpha * 0.72;
      ctx.strokeStyle = "#8f84f0";
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 18; i++) {
        const a1 = (i / 18) * Math.PI * 2;
        const a2 = ((i + 5) / 18) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(CX + Math.cos(a1) * 190, CY + Math.sin(a1) * 120);
        ctx.quadraticCurveTo(CX + Math.sin(i) * 40, CY + Math.cos(i) * 35, CX + Math.cos(a2) * 240, CY + Math.sin(a2) * 150);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  return {
    render(exp, seconds) {
      // Deep space background gradient
      const bg = ctx.createRadialGradient(CX, CY, 40, CX, CY, 620);
      bg.addColorStop(0, "#1c1b45");
      bg.addColorStop(1, "#121233");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Twinkling stars
      for (const st of stars) {
        const tw = 0.45 + 0.55 * Math.sin(seconds * 2.4 + st.phase);
        ctx.fillStyle = `rgba(255, 255, 255, ${tw.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      drawGalaxyAndWeb(exp, seconds);
      drawSolarSystem(exp, seconds);
      drawEarth(exp);

      const boyScale = Math.pow(10, -exp * 0.42);
      drawBoyAndHill(boyScale, seconds);

      // YOU pin stays locked on the boy/center
      const pinX = CX - 12 * clamp(boyScale, 0, 1);
      const pinY = CY + (46 - 48) * clamp(boyScale, 0, 1);
      drawYouPin(pinX, pinY, 0.5 + 0.5 * Math.sin(seconds * 4.5));
    },
    dispose() {},
  };
}
