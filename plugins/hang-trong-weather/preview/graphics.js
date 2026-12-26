const seeded = (i) => {
  const v = Math.sin(i * 183.17 + 19.35) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  octx.fillStyle = "#efe0c2";
  octx.fillRect(0, 0, off.width, off.height);

  // Horizontal do-paper fibers
  octx.strokeStyle = "rgba(140, 100, 64, 0.14)";
  octx.lineWidth = 1;
  for (let i = 0; i < 480; i++) {
    const x = seeded(i) * off.width;
    const y = seeded(i + 800) * off.height;
    const len = 12 + seeded(i + 1600) * 32;
    octx.beginPath();
    octx.moveTo(x, y);
    octx.lineTo(x + len, y + (seeded(i + 2400) - 0.5) * 3);
    octx.stroke();
  }

  // Brown corner vignette
  const vig = octx.createRadialGradient(480, 270, 180, 480, 270, 560);
  vig.addColorStop(0, "rgba(90, 58, 26, 0)");
  vig.addColorStop(1, "rgba(90, 58, 26, 0.34)");
  octx.fillStyle = vig;
  octx.fillRect(0, 0, off.width, off.height);

  return {
    render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0);
    },
    dispose() {
      off.width = 0;
      off.height = 0;
    },
  };
}
