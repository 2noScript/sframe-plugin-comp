const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const iris = root.querySelector("[data-iris]");
  const house = root.querySelector("[data-house]");
  const umbrella = root.querySelector("[data-umbrella]");
  const bolt = root.querySelector("[data-bolt]");
  const grainCanvas = root.querySelector("[data-grain]");
  const gctx = grainCanvas?.getContext("2d");

  return {
    renderFrame({ timeTicks }) {
      const rawT = timeTicks / ticksPerSecond;
      // Authentic 12fps 1930s animation cadence
      const t = Math.floor(rawT * 12) / 12;
      const frame12 = Math.floor(rawT * 12);

      // Continuous rubber-hose bouncy idle
      if (house) {
        const bobY = Math.abs(Math.sin(t * 7.5)) * 12;
        const squash = 1 + Math.sin(t * 15) * 0.04;
        house.setAttribute(
          "transform",
          `translate(480 ${(350 - bobY).toFixed(1)}) scale(${(1 / squash).toFixed(3)} ${squash.toFixed(3)})`
        );
      }

      // Umbrella pops open at 1.4s
      if (umbrella) {
        umbrella.setAttribute("opacity", t >= 1.4 ? "1" : "0");
      }

      // Lightning bolt & ZAP! flash (2.3s - 3.1s)
      if (bolt) {
        const showBolt = t >= 2.3 && t <= 3.1;
        bolt.setAttribute("opacity", showBolt ? "1" : "0");
      }

      // Iris-out closing from 4.3s to 5.1s
      if (iris) {
        const ip = easeInOut(clamp((rawT - 4.3) / 0.8));
        const r = (1 - ip) * 85;
        iris.style.clipPath = `circle(${r.toFixed(2)}% at 50% 52%)`;
      }

      // Film grain, vertical scratches & heavy vignette
      if (gctx && grainCanvas) {
        gctx.clearRect(0, 0, 960, 540);
        // Vignette
        const vig = gctx.createRadialGradient(480, 270, 180, 480, 270, 560);
        vig.addColorStop(0, "rgba(0,0,0,0)");
        vig.addColorStop(1, "rgba(18,12,6,0.62)");
        gctx.fillStyle = vig;
        gctx.fillRect(0, 0, 960, 540);

        // Vertical projector scratches
        gctx.strokeStyle = "rgba(245,235,214,0.28)";
        gctx.lineWidth = 1.2;
        for (let i = 0; i < 3; i++) {
          const sx = hash(frame12 * 13 + i * 7) * 960;
          gctx.beginPath();
          gctx.moveTo(sx, 0);
          gctx.lineTo(sx + (hash(i) - 0.5) * 6, 540);
          gctx.stroke();
        }
        // Dust specks
        gctx.fillStyle = "rgba(38,27,18,0.22)";
        for (let i = 0; i < 80; i++) {
          gctx.fillRect(hash(i + frame12 * 41) * 960, hash(i * 3 + frame12 * 19) * 540, 2, 2);
        }
      }
    },
    dispose() {
      if (gctx && grainCanvas) gctx.clearRect(0, 0, grainCanvas.width, grainCanvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
