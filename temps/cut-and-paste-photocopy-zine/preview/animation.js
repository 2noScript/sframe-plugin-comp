const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const noiseCanvas = root.querySelector("[data-noise]");
  const nctx = noiseCanvas?.getContext("2d");
  const svg = root.querySelector(".comp-template-scene");
  const s1 = root.querySelector("[data-scrap-1]");
  const s2 = root.querySelector("[data-scrap-2]");
  const s3 = root.querySelector("[data-scrap-3]");
  const scissors = root.querySelector("[data-scissors]");
  const tape = root.querySelector("[data-tape]");
  const marker = root.querySelector("[data-marker]");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      const frame12 = Math.floor(t * 12);

      // Gritty photocopy halftone & toner noise at 12fps
      if (nctx && noiseCanvas) {
        nctx.fillStyle = "#EBEBEA";
        nctx.fillRect(0, 0, 960, 540);
        // Coarse halftone dots on corners
        nctx.fillStyle = "rgba(20, 20, 20, 0.1)";
        for (let y = 10; y < 540; y += 16) {
          for (let x = 10; x < 960; x += 16) {
            nctx.beginPath();
            nctx.arc(x, y, 1.5, 0, Math.PI * 2);
            nctx.fill();
          }
        }
        // Toner speckles
        nctx.fillStyle = "rgba(20, 20, 20, 0.16)";
        for (let i = 0; i < 220; i++) {
          const nx = hash(i + frame12 * 131) * 960;
          const ny = hash(i * 3 + frame12 * 97) * 540;
          nctx.fillRect(nx, ny, 2, 2);
        }
      }

      // Subtle zine paper jitter
      if (svg) {
        const jx = (hash(frame12 * 7.1) - 0.5) * 3.5;
        const jy = (hash(frame12 * 11.3) - 0.5) * 3.5;
        svg.style.transform = `translate(${jx.toFixed(1)}px, ${jy.toFixed(1)}px)`;
      }

      // Ransom-note scraps slam in with wobble
      const slam = (el, start, tx, ty, baseRot) => {
        if (!el) return;
        const p = clamp((t - start) / 0.25);
        const wobble = p > 0 && p < 1 ? Math.sin(p * Math.PI * 3) * 6 : 0;
        el.setAttribute("opacity", p > 0 ? "1" : "0");
        el.setAttribute("transform", `translate(${tx} ${ty}) rotate(${(baseRot + wobble).toFixed(1)}) scale(${(1.25 - easeOut(p) * 0.25).toFixed(3)})`);
      };
      slam(s1, 0.15, 130, 108, -3);
      slam(s2, 0.55, 325, 102, 2.5);
      slam(s3, 0.95, 465, 112, -2);

      // Scissors snip along ellipse perimeter (1.4s - 3.2s)
      if (scissors) {
        const sp = clamp((t - 1.4) / 1.8);
        const angle = -Math.PI + sp * Math.PI * 1.4;
        const sx = 480 + Math.cos(angle) * 185;
        const sy = 305 + Math.sin(angle) * 96;
        scissors.setAttribute("opacity", sp > 0 && sp < 1 ? "1" : "0");
        scissors.setAttribute("transform", `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) rotate(${((angle * 180) / Math.PI + 90).toFixed(1)})`);
      }

      if (tape) tape.setAttribute("opacity", t >= 3.0 ? "1" : "0");
      if (marker) {
        const mp = easeOut(clamp((t - 3.6) / 0.35));
        marker.setAttribute("opacity", mp > 0 ? "1" : "0");
        marker.setAttribute("transform", `translate(480 468) scale(${mp.toFixed(3)} 1)`);
      }
    },
    dispose() {
      if (nctx && noiseCanvas) nctx.clearRect(0, 0, noiseCanvas.width, noiseCanvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
