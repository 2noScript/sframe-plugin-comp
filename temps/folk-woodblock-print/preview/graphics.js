const mix = (a, b, t) => a + (b - a) * t;
const mixHex = (c1, c2, t) => {
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const [r1, g1, b1] = p(c1);
  const [r2, g2, b2] = p(c2);
  return `rgb(${Math.round(mix(r1, r2, t))}, ${Math.round(mix(g1, g2, t))}, ${Math.round(mix(b1, b2, t))})`;
};

export function createWoodblockRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    render(sunset, s) {
      // Bokashi sky gradient shifting from indigo-cream to warm sunset
      const sky = ctx.createLinearGradient(0, 0, 0, 340);
      sky.addColorStop(0, mixHex("#3e4c68", "#c87a6e", sunset));
      sky.addColorStop(0.55, mixHex("#d9d6ca", "#f0c7b0", sunset));
      sky.addColorStop(1, mixHex("#e9e4d6", "#f3d9a0", sunset));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, 360);

      // Red sun rising at sunset
      if (sunset > 0.05) {
        ctx.save();
        ctx.globalAlpha = sunset;
        ctx.fillStyle = "#c83e31";
        ctx.beginPath();
        ctx.arc(715, mix(355, 225, sunset), 44, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Distant snow-capped indigo mountain
      ctx.fillStyle = "#7e92b4";
      ctx.strokeStyle = "#1c2438";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(540, 345);
      ctx.lineTo(715, 215);
      ctx.lineTo(890, 345);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#f4f1e8";
      ctx.beginPath();
      ctx.moveTo(715, 215);
      ctx.lineTo(672, 248);
      ctx.lineTo(695, 256);
      ctx.lineTo(715, 242);
      ctx.lineTo(735, 256);
      ctx.lineTo(758, 248);
      ctx.closePath();
      ctx.fill();

      // Flat horizontal ukiyo-e cloud bands
      ctx.fillStyle = mixHex("#c9cccc", "#e8b9a8", sunset);
      [
        [80, 95, 220, 22],
        [420, 68, 250, 20],
        [640, 145, 190, 18],
      ].forEach(([cx, cy, cw, ch], i) => {
        ctx.beginPath();
        ctx.roundRect(cx + Math.sin(s * 0.5 + i) * 14, cy, cw, ch, ch / 2);
        ctx.fill();
      });

      // Stacked indigo sea bands
      [
        [330, "#2e3f66", 1],
        [375, "#24345a", -1],
        [430, "#1c2848", 1],
      ].forEach(([baseY, col, dir], idx) => {
        ctx.fillStyle = col;
        ctx.strokeStyle = "#8ea0bc";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= W; x += 40) {
          const y = baseY + Math.sin(x * 0.02 + s * 2.2 * dir + idx) * 10;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
    },
    dispose() {},
  };
}
