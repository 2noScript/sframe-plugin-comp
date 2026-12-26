const seeded = (i) => {
  const v = Math.sin(i * 213.71 + 11.43) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  const grad = octx.createRadialGradient(480, 210, 40, 480, 270, 560);
  grad.addColorStop(0, "#6a1416");
  grad.addColorStop(0.55, "#3e090c");
  grad.addColorStop(1, "#120406");
  octx.fillStyle = grad;
  octx.fillRect(0, 0, off.width, off.height);

  // Velvet nap texture
  for (let i = 0; i < 2400; i++) {
    octx.fillStyle = i % 2 === 0 ? "rgba(255, 190, 170, 0.035)" : "rgba(0, 0, 0, 0.08)";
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
