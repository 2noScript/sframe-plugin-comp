const seeded = (i) => {
  const v = Math.sin(i * 173.13 + 31.7) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  return {
    render(seconds, intensity) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Subtle paper grain
      ctx.fillStyle = "rgba(30, 36, 64, 0.04)";
      for (let i = 0; i < 180; i++) {
        ctx.fillRect(seeded(i) * canvas.width, seeded(i + 500) * canvas.height, 2, 2);
      }

      if (intensity <= 0.02) return;

      // Radial anime speed lines converging near punch center (560, 310)
      const cx = 560;
      const cy = 310;
      ctx.save();
      ctx.strokeStyle = `rgba(30, 36, 64, ${0.55 * intensity})`;
      for (let i = 0; i < 42; i++) {
        const angle = (i / 42) * Math.PI * 2 + Math.floor(seconds * 12) * 0.07;
        const inner = 135 + seeded(i + 90) * 65;
        const outer = 620;
        ctx.lineWidth = 1.5 + seeded(i + 20) * 2.5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
        ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
        ctx.stroke();
      }
      ctx.restore();
    },
    dispose() {},
  };
}
