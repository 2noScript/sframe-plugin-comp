const W = 960;
const H = 540;

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function jitter(seed, q, amp = 2.2) {
  const s = Math.sin((seed + q * 37) * 127.1) * 43758.5453;
  return ((s - Math.floor(s)) - 0.5) * 2 * amp;
}

function boilLine(ctx, x1, y1, x2, y2, q, seed) {
  const mx = (x1 + x2) / 2 + jitter(seed + 1, q);
  const my = (y1 + y2) / 2 + jitter(seed + 2, q);
  ctx.beginPath();
  ctx.moveTo(x1 + jitter(seed + 3, q, 1.5), y1 + jitter(seed + 4, q, 1.5));
  ctx.quadraticCurveTo(mx, my, x2 + jitter(seed + 5, q, 1.5), y2 + jitter(seed + 6, q, 1.5));
  ctx.stroke();
}

function boilCircle(ctx, cx, cy, r, q, seed) {
  ctx.beginPath();
  const segs = 16;
  for (let i = 0; i <= segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    const rad = r + jitter(seed + i, q, 1.8);
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".doodle-canvas");
  const ctx = canvas.getContext("2d");
  const note = root.querySelector(".doodle-note");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const q = Math.floor(s * 10); // 10fps boil

      // 1. Ruled notebook paper
      ctx.fillStyle = "#faf8f0";
      ctx.fillRect(0, 0, W, H);
      ctx.strokeStyle = "#d4e0ee";
      ctx.lineWidth = 1.2;
      for (let y = 36; y < H; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "#f2b8b8";
      ctx.beginPath();
      ctx.moveTo(86, 0);
      ctx.lineTo(86, H);
      ctx.stroke();

      ctx.strokeStyle = "#1e40af";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";

      // 2. Window & glaring sun on left
      boilLine(ctx, 110, 80, 230, 80, q, 10);
      boilLine(ctx, 230, 80, 230, 210, q, 20);
      boilLine(ctx, 230, 210, 110, 210, q, 30);
      boilLine(ctx, 110, 210, 110, 80, q, 40);
      boilLine(ctx, 170, 80, 170, 210, q, 50);
      boilLine(ctx, 110, 145, 230, 145, q, 60);

      // Sunbeams
      ctx.strokeStyle = "#ff9922";
      ctx.lineWidth = 2.5;
      for (let i = 0; i < 4; i++) {
        boilLine(ctx, 240, 110 + i * 25, 340 + i * 18, 160 + i * 32, q, 70 + i * 7);
      }

      // 3. Bed & Character
      ctx.strokeStyle = "#1e40af";
      ctx.lineWidth = 3.5;
      // Bed frame
      boilLine(ctx, 290, 355, 650, 355, q, 100);
      boilLine(ctx, 290, 295, 290, 395, q, 110);
      boilLine(ctx, 650, 315, 650, 395, q, 120);

      const hide = smoothstep(2.8, 3.6, s);
      // Pillow
      boilCircle(ctx, 345, 325, 26, q, 130);

      if (hide < 0.5) {
        // Round sleeper head + Zzz
        boilCircle(ctx, 365, 302, 30, q, 140);
        // Closed sleepy eyes
        boilLine(ctx, 353, 300, 362, 302, q, 150);
        boilLine(ctx, 370, 302, 379, 300, q, 160);
        ctx.fillStyle = "#1e40af";
        ctx.font = "700 22px Comic Sans MS, cursive";
        ctx.fillText("Zzz", 385, 245 - ((s * 24) % 24));
      }

      // Blanket (pulled all the way over head when hiding)
      const blanketX = 415 - hide * 95;
      ctx.fillStyle = "rgba(212, 224, 238, 0.55)";
      ctx.beginPath();
      ctx.roundRect(blanketX, 275 - hide * 22, 640 - blanketX, 80 + hide * 22, 18);
      ctx.fill();
      ctx.stroke();

      if (hide >= 0.5) {
        // Two wide panicked eyes peeking out!
        ctx.fillStyle = "#ffffff";
        boilCircle(ctx, 348, 308, 10, q, 180);
        boilCircle(ctx, 376, 308, 10, q, 190);
        ctx.fillStyle = "#1e40af";
        ctx.beginPath();
        ctx.arc(348, 308, 3.5, 0, Math.PI * 2);
        ctx.arc(376, 308, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Shaking Alarm Clock on nightstand (1.4s -> 3.0s)
      const ring = s > 1.4 && s < 3.2;
      const shakeX = ring ? Math.sin(s * 52) * 8 : 0;
      const shakeY = ring ? Math.cos(s * 44) * 5 : 0;
      const cx = 755 + shakeX;
      const cy = 285 + shakeY;

      boilCircle(ctx, cx, cy, 34, q, 210);
      boilCircle(ctx, cx - 26, cy - 30, 11, q, 220);
      boilCircle(ctx, cx + 26, cy - 30, 11, q, 230);
      boilLine(ctx, cx, cy, cx, cy - 18, q, 240);
      boilLine(ctx, cx, cy, cx + 14, cy + 8, q, 250);

      if (ring) {
        ctx.fillStyle = "#ff4422";
        ctx.font = "900 28px Comic Sans MS, cursive";
        ctx.fillText("RING!!", cx - 44, cy - 58 + jitter(260, q, 3));
      }

      // 5. DOM Yellow Sticky Note Punchline
      const noteIn = smoothstep(4.0, 4.7, s);
      note.style.opacity = String(noteIn);
      note.style.transform = `translate(-50%, ${(1 - noteIn) * 16}px) rotate(-1.5deg)`;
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
