export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  // Cream comic paper + halftone dot grid
  octx.fillStyle = "#f4e9cf";
  octx.fillRect(0, 0, off.width, off.height);
  octx.fillStyle = "rgba(120, 88, 48, 0.14)";
  for (let y = 9; y < off.height; y += 16) {
    for (let x = 9; x < off.width; x += 16) {
      octx.beginPath();
      octx.arc(x, y, 1.4, 0, Math.PI * 2);
      octx.fill();
    }
  }

  return {
    render(seconds, kx, ky) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0);

      // Swirling aerodynamic airflow ribbons around the kite
      ctx.save();
      for (let i = -2; i <= 2; i++) {
        ctx.strokeStyle = i < 0 ? "rgba(25, 168, 224, 0.72)" : "rgba(194, 54, 27, 0.65)";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (let s = 0; s <= 12; s++) {
          const px = kx - 110 + s * 18;
          const py = ky + i * 16 + Math.sin(s * 0.6 - seconds * 7 + i) * 9;
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    },
    dispose() {
      off.width = 0;
      off.height = 0;
    },
  };
}
