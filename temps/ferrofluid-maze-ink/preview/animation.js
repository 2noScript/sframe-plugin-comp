const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const bottomCard = root.querySelector(".bottom-card");
  if (!canvas || !bottomCard) throw new Error("Missing Ferrofluid Maze elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const walls = [
    [170, 120, 170, 380],
    [310, 190, 310, 420],
    [450, 120, 450, 340],
    [590, 180, 590, 420],
    [730, 120, 730, 350],
    [170, 250, 310, 250],
    [450, 260, 590, 260],
  ];

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const flipT = 3.5;
      const flipP = easeOut((t - flipT) / 0.45);
      const crawlP = easeOut(t / 3.4);
      const rushP = easeOut((t - 3.85) / 1.4);

      bottomCard.style.opacity = String(easeOut((t - 3.6) / 0.4));

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#eef0f4";
      ctx.fillRect(0, 0, W, H);

      // White maze board
      ctx.save();
      ctx.shadowColor = "rgba(20, 30, 60, 0.16)";
      ctx.shadowBlur = 22;
      ctx.shadowOffsetY = 10;
      ctx.fillStyle = "#fbfbfd";
      ctx.beginPath();
      ctx.roundRect(48, 92, W - 96, 362, 18);
      ctx.fill();
      ctx.restore();

      // Grid dots
      ctx.fillStyle = "#dfe3ea";
      for (let y = 120; y <= 420; y += 50) {
        for (let x = 90; x <= W - 90; x += 70) {
          ctx.beginPath(); ctx.arc(x, y, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Dashed magnetic field lines
      ctx.save();
      ctx.strokeStyle = "rgba(47, 107, 255, 0.32)";
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 7]);
      ctx.lineDashOffset = -t * 30;
      for (const offset of [-65, 0, 65]) {
        ctx.beginPath();
        ctx.moveTo(110, 270);
        ctx.quadraticCurveTo(480, 270 + offset * 1.8, 850, 270);
        ctx.stroke();
      }
      ctx.restore();

      // Cyan shortcut revealed after pole flip
      if (flipP > 0.05) {
        ctx.save();
        ctx.globalAlpha = flipP;
        ctx.strokeStyle = "rgba(126, 240, 255, 0.38)";
        ctx.lineWidth = 26;
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(140, 275); ctx.lineTo(820, 275); ctx.stroke();
        ctx.strokeStyle = "#18c8e0";
        ctx.lineWidth = 4;
        ctx.setLineDash([12, 10]);
        ctx.stroke();
        ctx.restore();
      }

      // Maze walls
      ctx.save();
      ctx.strokeStyle = "#aab3c3";
      ctx.lineWidth = 12;
      ctx.lineCap = "round";
      for (const [x1, y1, x2, y2] of walls) {
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
      }
      ctx.restore();

      // Cyan goal node
      ctx.fillStyle = "#18c8e0";
      ctx.beginPath(); ctx.arc(825, 275, 22, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 18px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("★", 825, 276);

      // Glossy black ferrofluid blob with spikes -> combed flat on flip
      const bx = 135 + crawlP * 240 + rushP * 440;
      const by = 275 + (1 - flipP) * Math.sin(t * 2.6) * 52;
      ctx.save();
      ctx.translate(bx, by);

      const spikeCount = 16;
      ctx.fillStyle = "#0a0a0d";
      for (let i = 0; i < spikeCount; i++) {
        const baseA = (i / spikeCount) * Math.PI * 2;
        const combedA = 0.35 + (i - spikeCount / 2) * 0.05;
        const a = baseA * (1 - flipP) + combedA * flipP;
        const len = 36 + Math.sin(t * 6 + i) * 5 * (1 - flipP);
        ctx.save();
        ctx.rotate(a);
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(len, 0);
        ctx.lineTo(0, 6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      const bg = ctx.createRadialGradient(-10, -10, 4, 0, 0, 30);
      bg.addColorStop(0, "#3a3d4a");
      bg.addColorStop(0.6, "#14151b");
      bg.addColorStop(1, "#050507");
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.ellipse(0, 0, 30, 26, 0, 0, Math.PI * 2); ctx.fill();

      // Specular rim & eyes
      ctx.strokeStyle = "rgba(235, 240, 255, 0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 23, Math.PI * 1.1, Math.PI * 1.5); ctx.stroke();
      for (const ey of [-7, 7]) {
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.ellipse(10, ey, 5, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#050507";
        ctx.beginPath(); ctx.arc(12, ey, 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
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
