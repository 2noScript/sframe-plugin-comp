const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));

const hash = (n) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function createScene(root, { ticksPerSecond }) {
  const stageRoot = root.querySelector("[data-stage-root]");
  const svg = root.querySelector(".comp-template-scene");
  const arm = root.querySelector("[data-arm]");
  const bag = root.querySelector("[data-bag]");
  const burst = root.querySelector("[data-burst]");
  const stamp = root.querySelector("[data-stamp]");
  const banner = root.querySelector("[data-banner]");
  const rays = root.querySelector("[data-rays]");
  const canvas = root.querySelector(".template-painted-layer");
  const ctx = canvas?.getContext("2d");

  const ns = "http://www.w3.org/2000/svg";
  if (rays && rays.childElementCount === 0) {
    for (let i = 0; i < 16; i++) {
      const a0 = (i * Math.PI * 2) / 16;
      const a1 = a0 + Math.PI / 16;
      const p = document.createElementNS(ns, "polygon");
      p.setAttribute(
        "points",
        `0,0 ${(Math.cos(a0) * 650).toFixed(1)},${(Math.sin(a0) * 650).toFixed(1)} ${(Math.cos(a1) * 650).toFixed(1)},${(Math.sin(a1) * 650).toFixed(1)}`
      );
      p.setAttribute("fill", "#C8342A");
      p.setAttribute("opacity", "0.22");
      rays.appendChild(p);
    }
  }

  // Pre-bake linocut ink speckles onto offscreen canvas once
  let speckleCanvas = null;
  if (canvas) {
    speckleCanvas = document.createElement("canvas");
    speckleCanvas.width = canvas.width;
    speckleCanvas.height = canvas.height;
    const sctx = speckleCanvas.getContext("2d");
    for (let i = 0; i < 1800; i++) {
      const x = hash(i * 1.9) * 960;
      const y = hash(i * 4.3) * 540;
      sctx.fillStyle = i % 3 === 0 ? "rgba(244,236,224,0.16)" : "rgba(18,17,18,0.09)";
      sctx.fillRect(x, y, 1.8, 1.8);
    }
  }

  const hits = [1.2, 2.2, 3.0];

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Punch choreography on hits
      let punchExt = 0;
      let flash = false;
      let bagSwing = Math.sin(t * 2.2) * 3;
      let shakeX = 0;
      let shakeY = 0;

      for (const h of hits) {
        const dt = t - h;
        if (dt >= -0.15 && dt < 0.35) {
          const p = 1 - Math.abs(dt) / 0.35;
          punchExt = Math.max(punchExt, clamp(p * 1.4));
        }
        if (dt >= 0 && dt < 0.08) {
          flash = true;
        }
        if (dt >= 0 && dt < 0.6) {
          bagSwing += Math.sin(dt * 12) * (1 - dt / 0.6) * 16;
          shakeX += Math.sin(dt * 80) * (1 - dt / 0.6) * 8;
          shakeY += Math.cos(dt * 70) * (1 - dt / 0.6) * 6;
        }
      }

      if (stageRoot) {
        stageRoot.style.setProperty("--bg", flash ? "#121112" : "#F4ECE0");
        stageRoot.style.setProperty("--ink", flash ? "#F4ECE0" : "#121112");
      }

      if (svg) {
        svg.style.transform = `translate(${shakeX.toFixed(1)}px, ${shakeY.toFixed(1)}px)`;
      }

      if (arm) {
        arm.setAttribute("transform", `translate(${(punchExt * 72).toFixed(1)} 0)`);
      }
      if (bag) {
        bag.setAttribute("transform", `translate(610 40) rotate(${bagSwing.toFixed(2)} 0 -20)`);
      }
      if (burst) {
        burst.setAttribute("opacity", punchExt > 0.65 ? "1" : "0");
      }

      // Red slab stamp at 3.5s
      if (stamp) {
        const sp = clamp((t - 3.5) / 0.14);
        const sc = 1.4 - sp * 0.4;
        stamp.setAttribute("opacity", sp > 0 ? "1" : "0");
        stamp.setAttribute("transform", `translate(480 115) scale(${sc.toFixed(3)})`);
      }

      // Tilted paper banner at 4.1s
      if (banner) {
        const bp = clamp((t - 4.1) / 0.15);
        banner.setAttribute("opacity", bp > 0 ? "1" : "0");
      }

      // Poster rays in finale (4.5s - 6.0s)
      if (rays) {
        const rp = clamp((t - 4.5) / 0.35);
        rays.setAttribute("opacity", rp.toFixed(2));
        rays.setAttribute("transform", `translate(480 220) rotate(${(t * 6).toFixed(2)})`);
      }

      if (ctx && speckleCanvas) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(speckleCanvas, 0, 0);
      }
    },
    dispose() {
      if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
      speckleCanvas = null;
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
