const clamp01 = (v) => Math.max(0, Math.min(1, v));
const easeOut = (t) => 1 - Math.pow(1 - clamp01(t), 3);

function drawPanel(ctx, p, t) {
  const { x, y, w, h, tilt, label, mag, mood, speech, amp, appear } = p;
  const ap = easeOut((t - appear) / 0.35);
  if (ap <= 0.01) return;

  const shake = t >= appear + 0.2 ? Math.sin(t * 42 + appear * 10) * (amp * 0.14) : 0;
  ctx.save();
  ctx.translate(x + w * 0.5 + shake, y + h * 0.5 + (1 - ap) * 18);
  ctx.rotate(tilt);
  ctx.globalAlpha = ap;

  // Hard deep-teal drop shadow
  ctx.fillStyle = "#163b38";
  ctx.fillRect(-w * 0.5 + 6, -h * 0.5 + 6, w, h);

  // Cream graph-paper panel
  ctx.fillStyle = "#fbf3df";
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 3.5;
  ctx.fillRect(-w * 0.5, -h * 0.5, w, h);
  ctx.strokeRect(-w * 0.5, -h * 0.5, w, h);

  // Panel yellow tag + red magnitude label
  ctx.fillStyle = "#ffcf4a";
  ctx.fillRect(-w * 0.5 + 8, -h * 0.5 - 10, 62, 20);
  ctx.strokeRect(-w * 0.5 + 8, -h * 0.5 - 10, 62, 20);
  ctx.fillStyle = "#111111";
  ctx.font = "800 10px 'Be Vietnam Pro', sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(label, -w * 0.5 + 39, -h * 0.5 + 4);

  ctx.fillStyle = "#c8261d";
  ctx.font = "800 12px 'JetBrains Mono', monospace";
  ctx.textAlign = "right";
  ctx.fillText(mag, w * 0.5 - 10, -h * 0.5 + 18);

  // Face
  const fx = -w * 0.28;
  const fy = -4;
  ctx.fillStyle = mood === 3 ? "#ff8f7a" : "#ffd9a8";
  ctx.strokeStyle = "#111111";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(fx, fy, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#111111";
  ctx.beginPath(); ctx.arc(fx - 9, fy - 4, 2.5, 0, Math.PI * 2); ctx.arc(fx + 9, fy - 4, 2.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  if (mood === 0) ctx.arc(fx, fy + 4, 8, 0.1 * Math.PI, 0.9 * Math.PI);
  else if (mood === 1) { ctx.moveTo(fx - 8, fy + 8); ctx.lineTo(fx + 8, fy + 8); }
  else if (mood === 2) ctx.arc(fx, fy + 14, 8, 1.15 * Math.PI, 1.85 * Math.PI);
  else { ctx.fillStyle = "#5a1010"; ctx.ellipse(fx, fy + 10, 8, 10, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.stroke();

  // Speech balloon
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.ellipse(w * 0.16, -12, w * 0.26, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#111111";
  ctx.font = "700 13px 'Mali', system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(speech, w * 0.16, -8);

  // Red seismograph line inside panel
  ctx.strokeStyle = "#d92a1f";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  for (let sx = -w * 0.44; sx <= w * 0.44; sx += 8) {
    const sy = h * 0.34 + Math.sin(sx * 0.35 + t * 18) * amp * Math.sin((sx + w * 0.44) / (w * 0.88) * Math.PI);
    if (sx === -w * 0.44) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.stroke();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".comp-canvas");
  if (!canvas) throw new Error("Missing Four Seismic Panels canvas");
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  const panels = [
    { x: 56, y: 92, w: 404, h: 176, tilt: -0.02, label: "BEAT 01", mag: "M 1.2", mood: 0, speech: "All fine!", amp: 3, appear: 0.2 },
    { x: 500, y: 92, w: 404, h: 176, tilt: 0.02, label: "BEAT 02", mag: "M 3.4", mood: 1, speech: "Hmm...", amp: 10, appear: 1.0 },
    { x: 56, y: 300, w: 404, h: 176, tilt: 0.015, label: "BEAT 03", mag: "M 5.8", mood: 2, speech: "Wait what?", amp: 20, appear: 2.0 },
    { x: 500, y: 300, w: 404, h: 176, tilt: -0.02, label: "BEAT 04", mag: "M 8.9", mood: 3, speech: "WHOA!!", amp: 34, appear: 3.1 },
  ];

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#2f6f6a";
      ctx.fillRect(0, 0, W, H);

      // Deep-teal dot grid
      ctx.fillStyle = "rgba(22, 59, 56, 0.45)";
      for (let y = 12; y < H; y += 18) {
        for (let x = 12; x < W; x += 18) {
          ctx.beginPath(); ctx.arc(x, y, 2, 0, Math.PI * 2); ctx.fill();
        }
      }

      for (const p of panels) drawPanel(ctx, p, t);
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
