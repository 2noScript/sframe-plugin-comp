export function createGymRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const horizon = 394;

  // Pre-render brick wall & perspective grid to offscreen canvas
  const base = document.createElement("canvas");
  base.width = W;
  base.height = H;
  const b = base.getContext("2d");

  // Brick wall
  b.fillStyle = "#16131c";
  b.fillRect(0, 0, W, horizon);
  b.strokeStyle = "#0c0a10";
  b.lineWidth = 2;
  const bh = 20;
  const bw = 56;
  for (let row = 0; row * bh < horizon; row++) {
    const y = row * bh;
    b.beginPath();
    b.moveTo(0, y);
    b.lineTo(W, y);
    b.stroke();
    const off = (row % 2) * (bw * 0.5);
    for (let x = -bw + off; x < W; x += bw) {
      b.beginPath();
      b.moveTo(x, y);
      b.lineTo(x, y + bh);
      b.stroke();
    }
  }

  // Ambient neon glow on wall behind sign & athlete
  const glow = b.createRadialGradient(W * 0.5, 140, 20, W * 0.5, 190, 340);
  glow.addColorStop(0, "rgba(255, 79, 163, 0.20)");
  glow.addColorStop(0.5, "rgba(63, 231, 242, 0.10)");
  glow.addColorStop(1, "rgba(22, 19, 28, 0)");
  b.fillStyle = glow;
  b.fillRect(0, 0, W, horizon);

  // Dim background props (weight rack left, plates right)
  b.fillStyle = "rgba(122, 76, 255, 0.35)";
  b.fillRect(64, 320, 120, 14);
  b.fillRect(82, 334, 14, 60);
  b.fillRect(156, 334, 14, 60);

  b.fillStyle = "rgba(255, 59, 107, 0.4)";
  b.beginPath();
  b.roundRect(790, 336, 76, 26, 6);
  b.roundRect(782, 366, 92, 28, 6);
  b.fill();

  // Synthwave floor
  const floorGrad = b.createLinearGradient(0, horizon, 0, H);
  floorGrad.addColorStop(0, "#120a1e");
  floorGrad.addColorStop(1, "#220c2c");
  b.fillStyle = floorGrad;
  b.fillRect(0, horizon, W, H - horizon);

  // Perspective grid lines
  b.strokeStyle = "rgba(255, 63, 164, 0.45)";
  b.lineWidth = 1.6;
  for (let i = -8; i <= 8; i++) {
    b.beginPath();
    b.moveTo(W * 0.5 + i * 38, horizon);
    b.lineTo(W * 0.5 + i * 155, H);
    b.stroke();
  }
  [410, 434, 468, 512].forEach((y) => {
    b.beginPath();
    b.moveTo(0, y);
    b.lineTo(W, y);
    b.stroke();
  });

  // Bright teal horizon line
  b.strokeStyle = "#3fe7f2";
  b.lineWidth = 3;
  b.beginPath();
  b.moveTo(0, horizon);
  b.lineTo(W, horizon);
  b.stroke();

  return {
    render() {
      ctx.drawImage(base, 0, 0);
    },
    dispose() {},
  };
}
