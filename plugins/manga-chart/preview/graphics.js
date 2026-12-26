export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  octx.fillStyle = "#f6f2e8";
  octx.fillRect(0, 0, off.width, off.height);

  // 45-degree manga screentone dots
  octx.fillStyle = "#111111";
  const step = 10;
  for (let y = 0; y < off.height; y += step) {
    const shift = (Math.floor(y / step) % 2) * (step * 0.5);
    for (let x = 0; x < off.width; x += step) {
      const r = 0.8 + (y / off.height) * 1.1;
      octx.globalAlpha = 0.14;
      octx.beginPath();
      octx.arc(x + shift, y, r, 0, Math.PI * 2);
      octx.fill();
    }
  }
  octx.globalAlpha = 1;

  return {
    render(seconds, burst) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0);

      // Manga speed lines radiating from green candle burst (770, 80)
      if (burst > 0.02) {
        ctx.save();
        ctx.strokeStyle = `rgba(17, 17, 17, ${0.45 * burst})`;
        for (let i = 0; i < 36; i++) {
          const a = (i / 36) * Math.PI * 2;
          ctx.lineWidth = i % 2 === 0 ? 2.5 : 1.2;
          ctx.beginPath();
          ctx.moveTo(770 + Math.cos(a) * 90, 90 + Math.sin(a) * 90);
          ctx.lineTo(770 + Math.cos(a) * 650, 90 + Math.sin(a) * 650);
          ctx.stroke();
        }
        ctx.restore();
      }
    },
    dispose() {
      off.width = 0;
      off.height = 0;
    },
  };
}
