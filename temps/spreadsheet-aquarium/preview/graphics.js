const seeded = (i) => {
  const v = Math.sin(i * 197.31 + 19.35) * 43758.5453;
  return v - Math.floor(v);
};

const ROWS = [
  { item: "Rent", val: "$950", size: 22, color: "#4cc9f0" },
  { item: "Groceries", val: "$420", size: 15, color: "#f9c74f" },
  { item: "Eating out", val: "$1,200", size: 30, color: "#ff7a2f", winner: true },
  { item: "Transit", val: "$180", size: 12, color: "#90be6d" },
  { item: "Coffee", val: "$150", size: 11, color: "#f28482" },
];

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const pebbles = Array.from({ length: 140 }, (_, i) => ({
    x: seeded(i) * canvas.width,
    y: 486 + seeded(i + 200) * 50,
    rx: 5 + seeded(i + 400) * 9,
    ry: 3 + seeded(i + 600) * 5,
    col: ["#d9c7a3", "#b59b72", "#8c7658", "#e8dcc2"][i % 4],
  }));

  function drawFish(x, y, size, color, dir = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir, 1);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-size * 0.85, 0);
    ctx.lineTo(-size * 1.4, -size * 0.45);
    ctx.lineTo(-size * 1.4, size * 0.45);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#0e2a28";
    ctx.beginPath();
    ctx.arc(size * 0.48, -size * 0.12, Math.max(1.8, size * 0.1), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    render(seconds, selectP) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Jade-green aquarium water gradient
      const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
      grad.addColorStop(0, "#bff0e0");
      grad.addColorStop(0.22, "#6cc8b4");
      grad.addColorStop(0.65, "#2a8f80");
      grad.addColorStop(1, "#0f4b47");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Diagonal sunbeams
      for (let i = 0; i < 6; i++) {
        const sx = 120 + i * 150 + Math.sin(seconds * 0.7 + i) * 18;
        ctx.fillStyle = "rgba(255, 255, 255, 0.09)";
        ctx.beginPath();
        ctx.moveTo(sx, 0); ctx.lineTo(sx + 65, 0);
        ctx.lineTo(sx + 165, 500); ctx.lineTo(sx + 60, 500);
        ctx.closePath();
        ctx.fill();
      }

      // Gravel pebbles & bottom plants
      for (const p of pebbles) {
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, p.rx, p.ry, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "#2e9a4a";
      ctx.lineWidth = 8;
      ctx.lineCap = "round";
      for (const bx of [55, 85, 875, 905]) {
        ctx.beginPath();
        ctx.moveTo(bx, 520);
        ctx.quadraticCurveTo(bx + Math.sin(seconds * 2 + bx) * 18, 410, bx + Math.sin(seconds * 2.5 + bx) * 24, 320);
        ctx.stroke();
      }

      // Submerged Spreadsheet Grid
      const tx = 135;
      const ty = 95;
      const tw = 690;
      const rowH = 62;
      ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
      ctx.fillRect(tx, ty, tw, rowH * (ROWS.length + 1));

      // Header row
      ctx.fillStyle = "#21a366";
      ctx.fillRect(tx, ty, tw, 46);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 14px system-ui, sans-serif";
      ctx.fillText("ITEM", tx + 24, ty + 28);
      ctx.fillText("AMOUNT", tx + 230, ty + 28);
      ctx.fillText("FISH SCALE", tx + 420, ty + 28);

      ROWS.forEach((r, idx) => {
        const ry = ty + 46 + idx * rowH;
        ctx.strokeStyle = "rgba(20, 74, 50, 0.18)";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(tx, ry, tw, rowH);

        // Winner highlight
        if (r.winner && selectP > 0.02) {
          ctx.fillStyle = `rgba(33, 163, 102, ${0.18 * selectP})`;
          ctx.fillRect(tx, ry, tw, rowH);
          ctx.strokeStyle = "#21a366";
          ctx.lineWidth = 4 * selectP;
          ctx.strokeRect(tx + 1, ry + 1, tw - 2, rowH - 2);
        }

        ctx.fillStyle = "#12302c";
        ctx.font = "700 16px system-ui, sans-serif";
        ctx.fillText(r.item, tx + 24, ry + 37);
        ctx.font = "800 17px monospace";
        ctx.fillText(r.val, tx + 230, ry + 37);

        // Swimming fish inside cell
        const fx = tx + 455 + Math.sin(seconds * (1.8 + idx * 0.3) + idx) * 95;
        const dir = Math.cos(seconds * (1.8 + idx * 0.3) + idx) >= 0 ? 1 : -1;
        const fSize = r.winner ? r.size * (1 + 0.28 * selectP) : r.size;
        drawFish(fx, ry + rowH * 0.5, fSize, r.color, dir);
      });

      // Rising air bubbles
      ctx.strokeStyle = "rgba(255, 255, 255, 0.65)";
      ctx.lineWidth = 1.5;
      for (let b = 0; b < 14; b++) {
        const bx = 90 + b * 60 + Math.sin(seconds * 2 + b) * 10;
        const by = ((520 - seconds * (45 + (b % 3) * 18) - b * 40) % 520 + 520) % 520;
        ctx.beginPath(); ctx.arc(bx, by, 3 + (b % 3) * 1.5, 0, Math.PI * 2); ctx.stroke();
      }
    },
    dispose() {},
  };
}
