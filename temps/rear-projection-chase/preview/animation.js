const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);
const easeOutBack = (t) => {
  const x = clamp01(t) - 1;
  const c = 1.70158;
  return 1 + (c + 1) * x * x * x + c * x * x;
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  const turnCard = root.querySelector(".turn-card");
  if (!canvas || !turnCard) throw new Error("Missing Rear Projection elements");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const arrowP = easeOutBack((t - 2.6) / 0.55);
      const driveP = easeOut((t - 3.6) / 1.5);
      turnCard.style.opacity = String(clamp01((t - 2.4) / 0.4));

      ctx.clearRect(0, 0, W, H);

      // Navy-purple studio + spotlight
      ctx.fillStyle = "#2b1f4a";
      ctx.fillRect(0, 0, W, H * 0.62);
      const spot = ctx.createRadialGradient(W * 0.5, H * 0.25, 20, W * 0.5, H * 0.25, 320);
      spot.addColorStop(0, "rgba(255, 244, 209, 0.45)");
      spot.addColorStop(1, "rgba(255, 244, 209, 0)");
      ctx.fillStyle = spot;
      ctx.fillRect(0, 0, W, H * 0.62);

      // Wooden studio floor
      const fg = ctx.createLinearGradient(0, H * 0.6, 0, H);
      fg.addColorStop(0, "#7a4b2e");
      fg.addColorStop(1, "#3b2218");
      ctx.fillStyle = fg;
      ctx.fillRect(0, H * 0.6, W, H * 0.4);
      ctx.strokeStyle = "#2a160e";
      ctx.lineWidth = 2;
      for (let i = 1; i <= 5; i++) {
        const y = H * 0.6 + i * 38;
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Pink side curtains
      for (const side of [0, W - 78]) {
        ctx.fillStyle = "#d6336c";
        ctx.fillRect(side, 0, 78, H);
        ctx.fillStyle = "#a61e50";
        ctx.fillRect(side + 18, 0, 12, H);
        ctx.fillRect(side + 48, 0, 12, H);
      }

      // Hanging rear-projection screen
      const sx = 175, sy = 104, sw = 610, sh = 232;
      ctx.strokeStyle = "#c9b8f0";
      ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(sx + 60, 0); ctx.lineTo(sx + 60, sy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sx + sw - 60, 0); ctx.lineTo(sx + sw - 60, sy); ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, 10);
      ctx.clip();
      const sky = ctx.createLinearGradient(0, sy, 0, sy + sh * 0.65);
      sky.addColorStop(0, "#ffb3c7");
      sky.addColorStop(1, "#fff3d6");
      ctx.fillStyle = sky;
      ctx.fillRect(sx, sy, sw, sh);

      // Motion-blurred candy houses
      const houseColors = ["#ff8fb1", "#ffd166", "#7be0c3", "#8ec5ff"];
      for (let i = 0; i < 8; i++) {
        const bx = sx + ((i * 95 - t * 180) % (sw + 100) + sw + 100) % (sw + 100) - 50;
        ctx.fillStyle = houseColors[i % houseColors.length];
        ctx.fillRect(bx, sy + 64, 52, 92);
      }
      // Road
      ctx.fillStyle = "#7d67c9";
      ctx.fillRect(sx, sy + 148, sw, 84);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 5;
      ctx.setLineDash([28, 22]);
      ctx.lineDashOffset = t * 240;
      ctx.beginPath(); ctx.moveTo(sx, sy + 190); ctx.lineTo(sx + sw, sy + 190); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      ctx.strokeStyle = "#f7f0ff";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(sx, sy, sw, sh, 10);
      ctx.stroke();

      // Blue navigation UI route strip on floor
      ctx.save();
      ctx.strokeStyle = "#14408f";
      ctx.lineWidth = 44;
      ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(490, 340); ctx.quadraticCurveTo(540, 415, 910, 415); ctx.stroke();
      ctx.strokeStyle = "#2f7bff";
      ctx.lineWidth = 36;
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3.5;
      ctx.setLineDash([14, 14]);
      ctx.stroke();
      ctx.restore();

      // Giant turn arrow bursting out of projection screen
      if (arrowP > 0.01) {
        ctx.save();
        ctx.translate(680, 260);
        ctx.scale(arrowP, arrowP);
        ctx.fillStyle = "#2f7bff";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(-40, 26); ctx.lineTo(-40, -14); ctx.lineTo(14, -14);
        ctx.lineTo(14, -34); ctx.lineTo(58, 0); ctx.lineTo(14, 34); ctx.lineTo(14, 14); ctx.lineTo(-20, 14);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Cardboard car + wooden stick + paper actors
      const carX = 480 + driveP * 270;
      const carY = 345 + driveP * 48 + Math.sin(t * 28) * 3.5;
      ctx.save();
      ctx.translate(carX, carY);
      ctx.rotate(driveP * 0.08 + Math.sin(t * 19) * 0.025);

      // Wooden stick under chassis
      ctx.fillStyle = "#c48a4a";
      ctx.fillRect(-6, 36, 12, 55);

      // Paper actors
      for (const [ax, shirt] of [[-26, "#ffd166"], [16, "#7be0c3"]]) {
        ctx.fillStyle = shirt;
        ctx.fillRect(ax - 12, -46, 24, 28);
        ctx.fillStyle = "#ffcfa8";
        ctx.beginPath(); ctx.arc(ax, -56, 12, 0, Math.PI * 2); ctx.fill();
      }

      // Coral-red cardboard body
      ctx.fillStyle = "#ff6a5a";
      ctx.strokeStyle = "#7a2a24";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-84, -22, 168, 56, 14);
      ctx.fill();
      ctx.stroke();

      // Packing tape
      ctx.fillStyle = "rgba(242, 231, 182, 0.85)";
      ctx.fillRect(-14, -25, 28, 12);

      // Paper-plate wheels
      for (const wx of [-48, 48]) {
        ctx.fillStyle = "#ffffff";
        ctx.strokeStyle = "#14408f";
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(wx, 34, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#14408f";
        ctx.beginPath(); ctx.arc(wx, 34, 6, 0, Math.PI * 2); ctx.fill();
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
