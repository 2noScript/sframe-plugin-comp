const seeded = (i) => {
  const v = Math.sin(i * 199.31 + 17.53) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  octx.fillStyle = "#e8dfc6";
  octx.fillRect(0, 0, off.width, off.height);
  for (let i = 0; i < 2000; i++) {
    octx.fillStyle = i % 2 === 0 ? "rgba(42, 32, 24, 0.045)" : "rgba(255, 252, 240, 0.08)";
    octx.fillRect(seeded(i) * off.width, seeded(i + 4000) * off.height, 2, 2);
  }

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
