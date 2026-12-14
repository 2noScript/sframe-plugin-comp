export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const off = document.createElement("canvas");
  off.width = canvas.width;
  off.height = canvas.height;
  const octx = off.getContext("2d");

  octx.fillStyle = "#eceae4";
  octx.fillRect(0, 0, off.width, off.height);
  octx.strokeStyle = "#d6d3cb";
  octx.lineWidth = 1.2;
  for (let x = 0; x <= off.width; x += 40) {
    octx.beginPath(); octx.moveTo(x, 0); octx.lineTo(x, off.height); octx.stroke();
  }
  for (let y = 0; y <= off.height; y += 40) {
    octx.beginPath(); octx.moveTo(0, y); octx.lineTo(off.width, y); octx.stroke();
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
