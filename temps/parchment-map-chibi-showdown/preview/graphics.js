const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

export function createMapRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // Pre-render static parchment + coastlines + mountains to offscreen canvas for speed & crispness
  const base = document.createElement("canvas");
  base.width = W;
  base.height = H;
  const b = base.getContext("2d");

  // Parchment radial gradient
  const pg = b.createRadialGradient(W * 0.5, H * 0.5, 80, W * 0.5, H * 0.5, 580);
  pg.addColorStop(0, "#d9b98a");
  pg.addColorStop(0.72, "#c89f68");
  pg.addColorStop(1, "#7a5a35");
  b.fillStyle = pg;
  b.fillRect(0, 0, W, H);

  // Subtle stains & paper folds
  b.fillStyle = "rgba(181, 139, 87, 0.25)";
  [
    [180, 140, 95],
    [760, 410, 120],
    [520, 110, 75],
  ].forEach(([x, y, r]) => {
    b.beginPath();
    b.arc(x, y, r, 0, Math.PI * 2);
    b.fill();
  });

  // Gray-blue Mediterranean sea
  b.fillStyle = "#5e8c99";
  b.beginPath();
  b.moveTo(0, 310);
  b.quadraticCurveTo(220, 270, 420, 325);
  b.quadraticCurveTo(640, 365, 960, 295);
  b.lineTo(960, 540);
  b.lineTo(0, 540);
  b.closePath();
  b.fill();

  // Coastline ink stroke
  b.strokeStyle = "#4a3520";
  b.lineWidth = 2.5;
  b.beginPath();
  b.moveTo(0, 310);
  b.quadraticCurveTo(220, 270, 420, 325);
  b.quadraticCurveTo(640, 365, 960, 295);
  b.stroke();

  // Dashed sea wave lines
  b.strokeStyle = "rgba(244, 238, 223, 0.35)";
  b.setLineDash([8, 6]);
  b.lineWidth = 1.5;
  [380, 430, 480].forEach((y) => {
    b.beginPath();
    b.moveTo(140, y);
    b.quadraticCurveTo(480, y - 16, 840, y + 6);
    b.stroke();
  });
  b.setLineDash([]);

  // Woodcut mountain peaks
  b.strokeStyle = "#4a3520";
  b.fillStyle = "#c9a573";
  b.lineWidth = 2;
  [
    [350, 235, 36],
    [410, 215, 44],
    [470, 228, 38],
    [535, 218, 42],
  ].forEach(([mx, my, s]) => {
    b.beginPath();
    b.moveTo(mx - s, my + s * 0.65);
    b.lineTo(mx, my - s * 0.45);
    b.lineTo(mx + s, my + s * 0.65);
    b.closePath();
    b.fill();
    b.stroke();
  });

  // Compass rose (bottom-left)
  b.save();
  b.translate(82, 456);
  b.strokeStyle = "#4a3520";
  b.lineWidth = 1.6;
  b.beginPath();
  b.arc(0, 0, 28, 0, Math.PI * 2);
  b.stroke();
  b.fillStyle = "#4a3520";
  [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].forEach((ang) => {
    b.save();
    b.rotate(ang);
    b.beginPath();
    b.moveTo(0, -26);
    b.lineTo(5, 0);
    b.lineTo(-5, 0);
    b.closePath();
    b.fill();
    b.restore();
  });
  b.restore();

  return {
    render(litA, litB) {
      ctx.drawImage(base, 0, 0);

      // Side A moss green territory glow
      if (litA > 0.01) {
        ctx.save();
        ctx.globalAlpha = clamp(litA) * 0.34;
        ctx.fillStyle = "#9aa34a";
        ctx.beginPath();
        ctx.ellipse(225, 310, 145, 85, -0.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Side B burnt orange territory + dashed red border
      if (litB > 0.01) {
        ctx.save();
        ctx.globalAlpha = clamp(litB) * 0.38;
        ctx.fillStyle = "#d98b4b";
        ctx.beginPath();
        ctx.ellipse(735, 290, 155, 92, 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = clamp(litB) * 0.85;
        ctx.strokeStyle = "#b3262e";
        ctx.lineWidth = 2.5;
        ctx.setLineDash([7, 5]);
        ctx.stroke();
        ctx.restore();
      }
    },
    dispose() {},
  };
}
