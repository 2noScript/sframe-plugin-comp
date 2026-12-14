export function createPixelRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;
  const W = canvas.width;   // 240
  const H = canvas.height;  // 135

  const coins = [
    { x: 64, y: 88, at: 1.1 },
    { x: 96, y: 76, at: 1.8 },
    { x: 132, y: 66, at: 2.5 },
    { x: 164, y: 76, at: 3.2 },
    { x: 196, y: 88, at: 3.9 },
  ];

  return {
    render(s) {
      // Banded 8-bit sunset sky
      const bands = [
        [0, 32, "#7a3e8c"],
        [32, 62, "#a84476"],
        [62, 92, "#e04a5a"],
        [92, 135, "#f47a2b"],
      ];
      for (const [y1, y2, c] of bands) {
        ctx.fillStyle = c;
        ctx.fillRect(0, y1, W, y2 - y1);
      }

      // Striped pixel sun
      ctx.fillStyle = "#ffd23f";
      ctx.beginPath();
      ctx.arc(174, 62, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#e04a5a";
      for (let sy = 56; sy < 84; sy += 6) {
        ctx.fillRect(150, sy, 48, 2);
      }

      // Distant mountains
      ctx.fillStyle = "#5b3a7e";
      const mtns = [[0, 102, 55, 62, 110, 102], [85, 102, 140, 56, 200, 102], [170, 102, 215, 66, 240, 102]];
      for (const [x1, y1, x2, y2, x3, y3] of mtns) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.closePath();
        ctx.fill();
      }

      // Dark pine silhouette band
      ctx.fillStyle = "#2e2448";
      ctx.fillRect(0, 96, W, 20);
      for (let tx = 4; tx < W; tx += 14) {
        ctx.fillRect(tx, 90, 6, 6);
        ctx.fillRect(tx + 2, 86, 2, 4);
      }

      // Pixel waterfall on right
      ctx.fillStyle = "#4fa8e0";
      ctx.fillRect(204, 96, 18, 39);
      ctx.fillStyle = "#ffffff";
      const wfOff = Math.floor(s * 24) % 8;
      for (let wy = 96 + wfOff; wy < 135; wy += 8) {
        ctx.fillRect(207, wy, 3, 4);
        ctx.fillRect(215, wy - 3, 2, 4);
      }

      // Ground & floating platforms
      const drawPlatform = (px, py, pw, ph) => {
        ctx.fillStyle = "#4e2e1c";
        ctx.fillRect(px, py, pw, ph);
        ctx.fillStyle = "#7a4a2a";
        ctx.fillRect(px, py, pw - 2, ph - 2);
        ctx.fillStyle = "#5dbb3a";
        ctx.fillRect(px, py, pw, 4);
        ctx.fillStyle = "#2e7d32";
        ctx.fillRect(px, py + 4, pw, 2);
      };

      drawPlatform(0, 114, 204, 21);
      drawPlatform(82, 86, 42, 8);
      drawPlatform(148, 86, 40, 8);

      // "?" Mystery block
      const hitBounce = s > 3.55 && s < 3.85 ? -Math.sin(((s - 3.55) / 0.3) * Math.PI) * 5 : 0;
      const bx = 114;
      const by = Math.round(52 + hitBounce);
      ctx.fillStyle = "#4e2e1c";
      ctx.fillRect(bx, by, 14, 14);
      ctx.fillStyle = s > 3.7 ? "#b58b57" : "#ffc531";
      ctx.fillRect(bx + 1, by + 1, 12, 12);
      ctx.fillStyle = "#1e2440";
      ctx.fillRect(bx + 5, by + 3, 4, 2);
      ctx.fillRect(bx + 7, by + 5, 2, 2);
      ctx.fillRect(bx + 6, by + 9, 2, 2);

      // Spinning coins (disappear as hero collects them)
      for (const c of coins) {
        if (s >= c.at) continue;
        const spinW = Math.max(2, Math.round(Math.abs(Math.cos(s * 5 + c.x)) * 6));
        ctx.fillStyle = "#e07a16";
        ctx.fillRect(c.x - Math.floor(spinW / 2) - 1, c.y - 4, spinW + 2, 8);
        ctx.fillStyle = "#ffc531";
        ctx.fillRect(c.x - Math.floor(spinW / 2), c.y - 3, spinW, 6);
      }

      // Teal-hooded pixel hero running & jumping
      const heroX = Math.round(24 + (s / 6) * 182);
      const jump1 = Math.sin(Math.max(0, Math.min(1, (s - 0.8) / 1.4)) * Math.PI) * 26;
      const jump2 = Math.sin(Math.max(0, Math.min(1, (s - 3.1) / 1.0)) * Math.PI) * 32;
      const heroY = Math.round(102 - jump1 - jump2);

      // Shadow
      ctx.fillStyle = "rgba(16, 18, 30, 0.45)";
      ctx.fillRect(heroX - 4, 113, 10, 2);

      // Hero pixels (head, teal tunic, legs)
      ctx.fillStyle = "#ffd9b8";
      ctx.fillRect(heroX - 3, heroY - 6, 7, 6);
      ctx.fillStyle = "#2ec4a6";
      ctx.fillRect(heroX - 4, heroY - 7, 9, 3); // hood
      ctx.fillRect(heroX - 3, heroY, 7, 7);     // tunic
      ctx.fillStyle = "#1e2440";
      ctx.fillRect(heroX + 1, heroY - 4, 2, 2); // eye
      const step = Math.floor(s * 10) % 2;
      ctx.fillStyle = "#4e2e1c";
      ctx.fillRect(heroX - 3 + step * 2, heroY + 7, 3, 5);
      ctx.fillRect(heroX + 1 - step * 2, heroY + 7, 3, 5);
    },
    dispose() {},
  };
}
