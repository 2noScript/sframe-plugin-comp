const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

// 10x8 8-bit pig sprite: 0=empty, 1=pink, 2=deep-plum outline, 3=snout/eye
const SPRITE = [
  "0022000220",
  "0211222112",
  "0211111112",
  "2113111311",
  "2111333111",
  "0211111112",
  "0022111220",
  "0020000020",
];

const COLORS = { "1": "#f28aa8", "2": "#8c2f4b", "3": "#2a1a1f" };

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const stitchTag = root.querySelector(".stitch-tag");
  const rewardPop = root.querySelector(".reward-pop");
  if (!canvas || !stitchTag || !rewardPop) throw new Error("Missing Cross Stitch elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const cells = [];
  for (let r = 0; r < SPRITE.length; r++) {
    for (let c = 0; c < SPRITE[r].length; c++) {
      const ch = SPRITE[r][c];
      if (ch !== "0") cells.push({ r, c, color: COLORS[ch] });
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const stitchP = clamp01((t - 0.3) / 3.4);
      const freezeP = easeOut((t - 3.9) / 0.45);
      const hop = t >= 4.4 ? Math.abs(Math.sin((t - 4.4) * 5)) * 18 : 0;

      const doneCount = Math.floor(stitchP * cells.length);
      stitchTag.textContent = `STITCH ${Math.floor(stitchP * 220)}/220`;
      rewardPop.style.opacity = String(easeOut((t - 4.1) / 0.35));

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#efe6d0";
      ctx.fillRect(0, 0, W, H);

      // Aida fabric hole grid
      ctx.fillStyle = "#e2d7bd";
      for (let y = 10; y < H; y += 16) {
        for (let x = 10; x < W; x += 16) {
          ctx.fillRect(x, y, 2, 2);
        }
      }

      // Wooden embroidery hoop
      const cx = W * 0.5;
      const cy = 304;
      const hoopR = 176;
      ctx.fillStyle = "#f7f1e3";
      ctx.beginPath(); ctx.arc(cx, cy, hoopR - 14, 0, Math.PI * 2); ctx.fill();

      // Metal screw block at top-right of hoop
      ctx.fillStyle = "#c9ced6";
      ctx.fillRect(cx + 108, cy - 154, 24, 12);
      ctx.fillStyle = "#d29a5a";
      ctx.fillRect(cx + 96, cy - 162, 16, 28);

      const hg = ctx.createRadialGradient(cx - 40, cy - 40, 80, cx, cy, hoopR + 10);
      hg.addColorStop(0, "#f0c28a");
      hg.addColorStop(1, "#d29a5a");
      ctx.strokeStyle = hg;
      ctx.lineWidth = 22;
      ctx.beginPath(); ctx.arc(cx, cy, hoopR, 0, Math.PI * 2); ctx.stroke();

      // Draw sprite as X-stitches -> crisp 8-bit pixels on freeze
      const cellS = 20;
      const ox = cx - (10 * cellS) * 0.5 + freezeP * 38;
      const oy = cy - (8 * cellS) * 0.5 - hop;

      for (let i = 0; i < doneCount; i++) {
        const { r, c, color } = cells[i];
        const x = ox + c * cellS;
        const y = oy + r * cellS;
        if (freezeP > 0.5) {
          ctx.fillStyle = "rgba(42, 26, 31, 0.25)";
          ctx.fillRect(x + 4, y + 4, cellS - 1, cellS - 1);
          ctx.fillStyle = color;
          ctx.fillRect(x, y, cellS - 1, cellS - 1);
        } else {
          ctx.strokeStyle = color;
          ctx.lineWidth = 5;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(x + 3, y + 3); ctx.lineTo(x + cellS - 3, y + cellS - 3);
          ctx.moveTo(x + cellS - 3, y + 3); ctx.lineTo(x + 3, y + cellS - 3);
          ctx.stroke();
        }
      }

      // Silver needle & trailing thread while stitching
      if (doneCount < cells.length) {
        const cur = cells[doneCount];
        const nx = ox + cur.c * cellS + 10;
        const ny = oy + cur.r * cellS + 10;
        ctx.strokeStyle = cur.color;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(nx, ny);
        ctx.quadraticCurveTo(nx + 40, ny + 45, nx + 75, ny + 25);
        ctx.stroke();

        ctx.save();
        ctx.translate(nx + 28, ny + 22);
        ctx.rotate(-0.65);
        ctx.fillStyle = "#9aa3ad";
        ctx.fillRect(-2, -32, 4, 46);
        ctx.restore();
      }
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
