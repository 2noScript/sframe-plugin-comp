const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

export function createFeltRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    render(night, s) {
      // Navy night felt sky
      const sky = ctx.createLinearGradient(0, 0, 0, 360);
      sky.addColorStop(0, "#1e2758");
      sky.addColorStop(1, "#26306e");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      // Opening stitched sunset bands rolling away as night falls
      const sunsetAlpha = clamp(1 - night);
      if (sunsetAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = sunsetAlpha;
        [
          [0, 140, "#9c8cc8"],
          [110, 210, "#e89ab0"],
          [185, 285, "#f2b184"],
          [255, 360, "#f4d28e"],
        ].forEach(([y1, y2, col]) => {
          ctx.fillStyle = col;
          ctx.fillRect(0, y1, W, y2 - y1);
          ctx.strokeStyle = "rgba(242, 234, 216, 0.55)";
          ctx.setLineDash([6, 5]);
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(0, y1 + 8);
          ctx.lineTo(W, y1 + 8);
          ctx.stroke();
        });
        ctx.setLineDash([]);
        ctx.restore();
      }

      // Silver-gray felt crescent moon
      ctx.save();
      ctx.globalAlpha = clamp(night * 1.1);
      ctx.fillStyle = "#c8ccd8";
      ctx.beginPath();
      ctx.arc(820, 96, 30, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1e2758";
      ctx.beginPath();
      ctx.arc(832, 88, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Wavy felt sea bands
      [
        [345, "#3fa6a8", 1],
        [395, "#2f70b0", -1],
        [450, "#234e94", 1],
      ].forEach(([baseY, col, dir], idx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= W; x += 36) {
          const y = baseY + Math.sin(x * 0.016 + s * 1.6 * dir + idx) * 9;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        // Cream stitch line along wave crest
        ctx.strokeStyle = "rgba(242, 234, 216, 0.55)";
        ctx.setLineDash([7, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 36) {
          const y = baseY + 7 + Math.sin(x * 0.016 + s * 1.6 * dir + idx) * 9;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      });
    },
    dispose() {},
  };
}
