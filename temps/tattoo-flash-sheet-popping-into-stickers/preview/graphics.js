export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required for wooden wall background");

  const random = (index) => {
    const wave = Math.sin(index * 259.831 + 19.35) * 56168.31;
    return wave - Math.floor(wave);
  };

  // Pre-render static wooden plank wall with grain & rivets once
  const offscreen = document.createElement("canvas");
  offscreen.width = canvas.width;
  offscreen.height = canvas.height;
  const octx = offscreen.getContext("2d");

  const plankCount = 8;
  const plankW = canvas.width / plankCount;
  for (let p = 0; p < plankCount; p++) {
    const x = p * plankW;
    const tone = (random(p + 11) - 0.5) * 14;
    const r = Math.round(90 + tone);
    const g = Math.round(58 + tone * 0.7);
    const b = Math.round(34 + tone * 0.5);
    octx.fillStyle = `rgb(${r}, ${g}, ${b})`;
    octx.fillRect(x, 0, plankW, canvas.height);

    // Vertical wood grain streaks
    for (let s = 0; s < 42; s++) {
      const gx = x + 4 + random(p * 100 + s) * (plankW - 8);
      const gy = random(p * 100 + s + 50) * canvas.height;
      const gh = 40 + random(p * 100 + s + 80) * 180;
      octx.fillStyle = s % 2 === 0 ? "rgba(32, 18, 10, 0.16)" : "rgba(180, 128, 86, 0.08)";
      octx.fillRect(gx, gy, 1.5, gh);
    }

    // Plank seam
    octx.fillStyle = "#1c100a";
    octx.fillRect(x, 0, 2.5, canvas.height);

    // Rivets
    octx.fillStyle = "#24160e";
    octx.beginPath();
    octx.arc(x + 14, 24, 3, 0, Math.PI * 2);
    octx.arc(x + plankW - 14, 24, 3, 0, Math.PI * 2);
    octx.fill();
  }

  return {
    render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(offscreen, 0, 0);
    },
    dispose() {
      offscreen.width = 0;
      offscreen.height = 0;
    },
  };
}
