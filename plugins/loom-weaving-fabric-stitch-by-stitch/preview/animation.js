const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".loom-canvas");
  const ctx = canvas.getContext("2d");
  const tag = root.querySelector(".loom-tag");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const revealStole = smoothstep(2.6, 3.6, s);

      // 1. Warm atelier backdrop & fabric shelves
      ctx.fillStyle = "#ede0cc";
      ctx.fillRect(0, 0, W, H);

      // Fabric shelves in background
      ctx.fillStyle = "#7a5234";
      ctx.fillRect(70, 120, 210, 14);
      ctx.fillRect(680, 120, 210, 14);
      ctx.fillRect(70, 240, 210, 14);
      ctx.fillRect(680, 240, 210, 14);

      const boltColors = ["#e89b1e", "#d93829", "#2e7d32", "#1e2430", "#3b6fa8"];
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = boltColors[i];
        ctx.fillRect(85 + i * 46, 78, 36, 42);
        ctx.fillStyle = boltColors[(i + 2) % 5];
        ctx.fillRect(695 + i * 46, 78, 36, 42);
      }

      // 2. Loom Weaving Phase (0s -> 3.0s)
      if (revealStole < 0.98) {
        ctx.save();
        ctx.globalAlpha = 1 - revealStole;
        const lx = W * 0.5 - 150;
        const ly = 70;
        const lw = 300;
        const lh = 340;

        // Wooden loom frame
        ctx.strokeStyle = "#6b4426";
        ctx.lineWidth = 14;
        ctx.strokeRect(lx, ly, lw, lh);

        // Vertical warp threads
        ctx.strokeStyle = "#f5ebd8";
        ctx.lineWidth = 2;
        for (let x = lx + 18; x < lx + lw - 10; x += 12) {
          ctx.beginPath();
          ctx.moveTo(x, ly + 8);
          ctx.lineTo(x, ly + lh - 8);
          ctx.stroke();
        }

        // Progressive weft rows stitched by shuttle
        const weaveProg = clamp01(s / 2.4);
        const totalRows = 22;
        const drawnRows = Math.floor(weaveProg * totalRows);
        const rowH = 12;
        const kente = ["#e89b1e", "#1e2430", "#d93829", "#2e7d32", "#e89b1e"];

        for (let r = 0; r < drawnRows; r++) {
          const ry = ly + lh - 24 - r * rowH;
          for (let c = 0; c < 11; c++) {
            ctx.fillStyle = kente[(r + c) % kente.length];
            ctx.fillRect(lx + 14 + c * 25, ry, 23, rowH - 2);
          }
        }

        // Moving wooden shuttle
        if (weaveProg < 0.99) {
          const shutX = W * 0.5 + Math.sin(s * 11) * 140;
          const shutY = ly + lh - 20 - drawnRows * rowH;
          ctx.fillStyle = "#8c542b";
          ctx.beginPath();
          ctx.ellipse(shutX, shutY, 34, 9, 0, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 3. Mannequin & Draped Graduation Stole Phase (2.6s -> 6.0s)
      if (revealStole > 0.02) {
        ctx.save();
        ctx.globalAlpha = revealStole;
        const mx = W * 0.5;
        const my = 275;

        // Mannequin stand & torso
        ctx.fillStyle = "#4a3222";
        ctx.fillRect(mx - 6, my + 80, 12, 110);
        ctx.fillStyle = "#f2e8d5";
        ctx.beginPath();
        ctx.moveTo(mx - 58, my - 55);
        ctx.lineTo(mx + 58, my - 55);
        ctx.lineTo(mx + 42, my + 90);
        ctx.lineTo(mx - 42, my + 90);
        ctx.closePath();
        ctx.fill();

        // Mortarboard cap above mannequin
        ctx.fillStyle = "#1e2430";
        ctx.beginPath();
        ctx.arc(mx, my - 102, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(mx - 58, my - 122);
        ctx.lineTo(mx, my - 142);
        ctx.lineTo(mx + 58, my - 122);
        ctx.lineTo(mx, my - 102);
        ctx.closePath();
        ctx.fill();
        // Gold tassel
        ctx.strokeStyle = "#e89b1e";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mx + 42, my - 116);
        ctx.lineTo(mx + 46, my - 88);
        ctx.stroke();

        // Draped Kente Graduation Stole
        for (const side of [-1, 1]) {
          const sx = mx + side * 26;
          ctx.fillStyle = "#e89b1e";
          ctx.fillRect(sx - 15, my - 62, 30, 168);
          for (let k = 0; k < 6; k++) {
            ctx.fillStyle = k % 3 === 0 ? "#1e2430" : k % 3 === 1 ? "#d93829" : "#2e7d32";
            ctx.fillRect(sx - 15, my - 46 + k * 24, 30, 12);
          }
        }
        ctx.restore();
      }

      // 4. DOM Tailor Tag
      const tagIn = smoothstep(3.8, 4.7, s);
      tag.style.opacity = String(tagIn);
      tag.style.transform = `translate(-50%, ${(1 - tagIn) * 14}px)`;
    },
    dispose() {},
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
