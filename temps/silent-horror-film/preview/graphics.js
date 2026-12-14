const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function createFilmGrain(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    render(s) {
      ctx.clearRect(0, 0, W, H);
      const frame = Math.floor(s * 18);

      // Subtle 1920s film scratches & dust specks
      ctx.strokeStyle = "rgba(230, 238, 248, 0.22)";
      ctx.lineWidth = 1;
      for (let i = 0; i < 3; i++) {
        if (rand(frame * 7 + i) > 0.45) {
          const sx = rand(frame * 13 + i * 5) * W;
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + (rand(i) - 0.5) * 4, H);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      for (let i = 0; i < 16; i++) {
        const dx = rand(frame * 19 + i * 3) * W;
        const dy = rand(frame * 23 + i * 5) * H;
        ctx.fillRect(dx, dy, 2, 2);
      }

      // Vignette border
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.25, W * 0.5, H * 0.5, W * 0.62);
      vig.addColorStop(0, "rgba(5, 5, 5, 0)");
      vig.addColorStop(1, "rgba(5, 5, 5, 0.65)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);
    },
    dispose() {},
  };
}
