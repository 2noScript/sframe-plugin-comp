const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const line1 = root.querySelector("[data-line-1]");
  const line2 = root.querySelector("[data-line-2]");
  if (!canvas) throw new Error("Missing Canvas 2D");
  const ctx = canvas.getContext("2d");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const W = 960;
      const H = 540;

      // Smooth upward camera tilt from hill (0s) -> clouds & sun (6.0s)
      const tilt = easeInOut(clamp((t - 1.2) / 3.8));
      const panY = tilt * 240;

      // Sky gradient
      const sky = ctx.createLinearGradient(0, -240 + panY, 0, H + panY);
      sky.addColorStop(0, "#2f4b82");
      sky.addColorStop(0.55, "#749fd4");
      sky.addColorStop(1, "#e2d4f0");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(0, panY);

      // Radiant sun & god rays above clouds
      const sunY = -75;
      const sunGlow = ctx.createRadialGradient(540, sunY, 15, 540, sunY, 210);
      sunGlow.addColorStop(0, "rgba(255, 252, 224, 0.95)");
      sunGlow.addColorStop(0.4, "rgba(254, 240, 138, 0.45)");
      sunGlow.addColorStop(1, "rgba(254, 240, 138, 0)");
      ctx.fillStyle = sunGlow;
      ctx.beginPath();
      ctx.arc(540, sunY, 210, 0, Math.PI * 2);
      ctx.fill();

      // 3-tone towering anime cumulus clouds (dark lavender, light lavender, cream highlight)
      const cloudDrift = t * 14;
      const drawCloud = (cx, cy, s) => {
        ctx.fillStyle = "#9586b8";
        ctx.beginPath();
        ctx.arc(cx, cy + 16 * s, 68 * s, 0, Math.PI * 2);
        ctx.arc(cx + 68 * s, cy + 20 * s, 56 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#c9bfe0";
        ctx.beginPath();
        ctx.arc(cx - 10 * s, cy, 66 * s, 0, Math.PI * 2);
        ctx.arc(cx + 62 * s, cy + 6 * s, 54 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#fff8eb";
        ctx.beginPath();
        ctx.arc(cx - 16 * s, cy - 12 * s, 54 * s, 0, Math.PI * 2);
        ctx.arc(cx + 48 * s, cy - 6 * s, 44 * s, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(220 + cloudDrift * 0.5, 135, 1.3);
      drawCloud(720 + cloudDrift * 0.4, 95, 1.55);
      drawCloud(480 + cloudDrift * 0.3, -45, 1.15);

      // Windswept grassy hill (slides down as camera tilts up)
      ctx.fillStyle = "#3f7d4c";
      ctx.beginPath();
      ctx.moveTo(0, 410);
      ctx.quadraticCurveTo(340, 320, 680, 385);
      ctx.quadraticCurveTo(840, 415, 960, 370);
      ctx.lineTo(960, 560);
      ctx.lineTo(0, 560);
      ctx.closePath();
      ctx.fill();

      // Swaying grass blades blowing right
      ctx.strokeStyle = "#68b672";
      ctx.lineWidth = 2.6;
      ctx.lineCap = "round";
      for (let i = 0; i < 65; i++) {
        const gx = i * 15 + hash(i) * 8;
        const gy = 395 + Math.sin(gx * 0.01) * 28 + hash(i * 3) * 70;
        const sway = 14 + Math.sin(t * 4.5 + i * 0.4) * 7;
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + sway * 0.5, gy - 18, gx + sway, gy - 32);
        ctx.stroke();
      }

      // Girl silhouette with fluttering ribbon on hill
      ctx.fillStyle = "#1f2438";
      ctx.beginPath();
      ctx.moveTo(270, 395);
      ctx.lineTo(286, 315);
      ctx.lineTo(306, 315);
      ctx.lineTo(324, 395);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(296, 296, 14, 0, Math.PI * 2);
      ctx.fill();
      // Fluttering scarf/ribbon
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(298, 316);
      ctx.quadraticCurveTo(325, 310 + Math.sin(t * 9) * 8, 355, 318 + Math.cos(t * 9) * 8);
      ctx.stroke();

      // Paper Airplane soaring diagonally toward the sun
      const planeP = easeInOut(clamp((t - 0.8) / 4.4));
      const px = 315 + planeP * 285;
      const py = 295 - planeP * 365;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.55 + Math.sin(t * 3) * 0.06);
      ctx.fillStyle = "#fffbeb";
      ctx.strokeStyle = "#475569";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(22, 0);
      ctx.lineTo(-18, -10);
      ctx.lineTo(-10, 0);
      ctx.lineTo(-18, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // Wind streak lines
      ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 6; i++) {
        const wx = ((t * 240 + hash(i * 5) * 960) % 960);
        const wy = -120 + hash(i * 11) * 540;
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(wx + 65, wy - 6);
        ctx.stroke();
      }

      ctx.restore();

      if (line1) line1.style.opacity = t < 3.2 ? "1" : "0";
      if (line2) line2.style.opacity = t >= 3.2 ? String(clamp((t - 3.2) / 0.5)) : "0";
    },
    dispose() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
