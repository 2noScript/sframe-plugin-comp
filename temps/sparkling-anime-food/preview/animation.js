const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const signEl = root.querySelector("[data-sign]");
  if (!canvas) throw new Error("Missing Canvas 2D");
  const ctx = canvas.getContext("2d");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const W = 960;
      const H = 540;

      // Continuous pull-back from extreme close-up (1.55 -> 0.82) between 3.2s and 5.4s
      const pull = easeInOut(clamp((t - 3.2) / 2.0));
      const scale = 1.48 - pull * 0.66;

      // Night eatery backdrop
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, "#140d14");
      bg.addColorStop(0.6, "#2c181b");
      bg.addColorStop(1, "#42241d");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Warm bokeh & hanging red lanterns visible as camera pulls back
      for (let i = 0; i < 18; i++) {
        const bx = hash(i * 3.1) * W;
        const by = hash(i * 7.3) * H * 0.75;
        const br = 12 + hash(i * 5.7) * 28;
        ctx.fillStyle = i % 3 === 0 ? "rgba(251,191,36,0.22)" : i % 3 === 1 ? "rgba(239,68,68,0.2)" : "rgba(134,239,172,0.16)";
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pull > 0.05) {
        ctx.save();
        ctx.globalAlpha = pull;
        for (const lx of [170, 790]) {
          ctx.strokeStyle = "#fde047";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(lx, 0);
          ctx.lineTo(lx, 75);
          ctx.stroke();
          ctx.fillStyle = "#dc2626";
          ctx.beginPath();
          ctx.ellipse(lx, 110, 32, 42, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#fde047";
          ctx.fillRect(lx - 14, 68, 28, 8);
          ctx.fillRect(lx - 14, 148, 28, 8);
        }
        ctx.restore();
      }

      ctx.save();
      ctx.translate(W / 2, H / 2 + 25 - pull * 30);
      ctx.scale(scale, scale);

      // Ceramic Ramen Bowl
      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.ellipse(0, 45, 225, 118, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#f8fafc";
      ctx.lineWidth = 5;
      ctx.stroke();

      // Glowing Amber Broth
      const broth = ctx.createRadialGradient(-30, 15, 20, 0, 38, 205);
      broth.addColorStop(0, "#fde047");
      broth.addColorStop(0.55, "#d97706");
      broth.addColorStop(1, "#7c2d12");
      ctx.fillStyle = broth;
      ctx.beginPath();
      ctx.ellipse(0, 38, 202, 98, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glistening oil droplets & anime broth highlights
      ctx.fillStyle = "rgba(255, 251, 235, 0.72)";
      for (let i = 0; i < 14; i++) {
        const ox = (hash(i * 4.1) - 0.5) * 300;
        const oy = 38 + (hash(i * 9.3) - 0.5) * 120;
        const r = 4 + hash(i * 2.7) * 8;
        ctx.beginPath();
        ctx.ellipse(ox, oy, r * 1.4, r * 0.7, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Toppings: Chashu, Soft Egg, Scallions
      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.ellipse(-95, 25, 34, 22, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.ellipse(-95, 25, 16, 11, -0.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#9a3412";
      ctx.beginPath();
      ctx.ellipse(98, 36, 44, 28, 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Crown Splash when beef drops around 1.1s - 1.9s
      const splashP = clamp((t - 1.0) / 0.8);
      if (splashP > 0 && splashP < 1) {
        const amp = Math.sin(splashP * Math.PI) * 34;
        ctx.fillStyle = "#fde68a";
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI * 2) / 10;
          const sx = Math.cos(a) * (45 + splashP * 35);
          const sy = 35 + Math.sin(a) * 18 - amp;
          ctx.beginPath();
          ctx.arc(sx, sy, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Chopsticks lifting glowing noodles (2.1s - 6.0s)
      const lift = easeInOut(clamp((t - 2.0) / 1.2));
      const liftY = -lift * 72 + Math.sin(t * 3) * 4 * lift;

      if (lift > 0.1) {
        // Additive light rays behind lifted noodles
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        ctx.globalAlpha = 0.16 * lift;
        ctx.fillStyle = "#fef08a";
        for (let i = 0; i < 12; i++) {
          const a = (i * Math.PI * 2) / 12 + t * 0.2;
          ctx.beginPath();
          ctx.moveTo(0, -10 + liftY);
          ctx.lineTo(Math.cos(a) * 240, Math.sin(a) * 240 + liftY);
          ctx.lineTo(Math.cos(a + 0.12) * 240, Math.sin(a + 0.12) * 240 + liftY);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();

        // Stacked halo noodle strands
        for (let i = -3; i <= 3; i++) {
          const nx = i * 8;
          ctx.strokeStyle = "rgba(253, 224, 71, 0.28)";
          ctx.lineWidth = 10;
          ctx.beginPath();
          ctx.moveTo(nx, -30 + liftY);
          ctx.quadraticCurveTo(nx + Math.sin(t * 4 + i) * 8, 10 + liftY * 0.5, nx * 0.7, 38);
          ctx.stroke();

          ctx.strokeStyle = "#fef9c3";
          ctx.lineWidth = 3.5;
          ctx.stroke();
        }
      }

      // Chopsticks
      ctx.strokeStyle = "#3f2718";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-25, -32 + liftY);
      ctx.lineTo(240, -125 + liftY);
      ctx.moveTo(-22, -22 + liftY);
      ctx.lineTo(245, -102 + liftY);
      ctx.stroke();

      // Rising anime steam bands
      ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
      ctx.lineWidth = 12;
      for (let i = 0; i < 4; i++) {
        const sx = -90 + i * 60;
        const phase = (t * 0.6 + i * 0.35) % 1;
        ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.28;
        ctx.beginPath();
        ctx.moveTo(sx, 10 - phase * 110);
        ctx.bezierCurveTo(
          sx - 18,
          -30 - phase * 110,
          sx + 18,
          -70 - phase * 110,
          sx,
          -110 - phase * 110
        );
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Sparkling 4-point anime stars
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < 8; i++) {
        const sp = Math.max(0, Math.sin(t * 4 + i * 1.3));
        const sx = (hash(i * 6.7) - 0.5) * 280;
        const sy = (hash(i * 10.3) - 0.5) * 140;
        const r = 10 * sp;
        ctx.beginPath();
        ctx.moveTo(sx, sy - r);
        ctx.lineTo(sx + r * 0.25, sy - r * 0.25);
        ctx.lineTo(sx + r, sy);
        ctx.lineTo(sx + r * 0.25, sy + r * 0.25);
        ctx.lineTo(sx, sy + r);
        ctx.lineTo(sx - r * 0.25, sy + r * 0.25);
        ctx.lineTo(sx - r, sy);
        ctx.lineTo(sx - r * 0.25, sy - r * 0.25);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();

      if (signEl) {
        signEl.style.opacity = String(clamp((t - 4.0) / 0.5));
      }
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
