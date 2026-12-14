export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  // 45-degree halftone dot screen + aged paper grain
  octx.fillStyle = "#ffffff";
  octx.fillRect(0, 0, off.width, off.height);
  octx.fillStyle = "#5a4232";
  const step = 7;
  for (let y = 0; y < off.height; y += step) {
    const rowOffset = (Math.floor(y / step) % 2) * (step * 0.5);
    for (let x = 0; x < off.width; x += step) {
      octx.beginPath();
      octx.arc(x + rowOffset, y, 1.35, 0, Math.PI * 2);
      octx.fill();
    }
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
