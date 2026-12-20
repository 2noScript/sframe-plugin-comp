const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

function createScene(root, { ticksPerSecond }) {
  const bgCanvas = root.querySelector("[data-bg]");
  const bctx = bgCanvas?.getContext("2d");
  const mainWin = root.querySelector("[data-win-main]");
  const warnWin = root.querySelector("[data-win-warn]");
  const endWin = root.querySelector("[data-win-end]");
  const typedEl = root.querySelector("[data-typed]");
  const fillEl = root.querySelector("[data-fill]");
  const cursorEl = root.querySelector("[data-cursor]");

  const msg = "Installing RETRO_PACK_98... 100% cozy!";

  // Pre-draw dithered 90s sunset desktop wallpaper
  if (bctx && bgCanvas) {
    const g = bctx.createLinearGradient(0, 0, 0, 540);
    g.addColorStop(0, "#3b2d5e");
    g.addColorStop(0.55, "#c0566b");
    g.addColorStop(1, "#f4a261");
    bctx.fillStyle = g;
    bctx.fillRect(0, 0, 960, 540);

    // Ordered pixel dither grid
    bctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    for (let y = 0; y < 540; y += 6) {
      for (let x = (y % 12 === 0 ? 0 : 3); x < 960; x += 6) {
        bctx.fillRect(x, y, 2, 2);
      }
    }
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Typed text & progress bar (0 - 2.6s)
      if (typedEl) {
        const chars = Math.floor(clamp(t / 1.4) * msg.length);
        typedEl.textContent = msg.slice(0, chars);
      }
      if (fillEl) {
        fillEl.style.width = `${Math.round(clamp(t / 2.2) * 100)}%`;
      }

      // Warning popup appears at 2.2s, closes at 3.8s
      if (warnWin) {
        warnWin.style.opacity = t >= 2.2 && t < 3.8 ? "1" : "0";
      }

      // Main & warn windows close, end shop window opens at 3.8s
      if (mainWin) mainWin.style.opacity = t < 3.8 ? "1" : "0";
      if (endWin) endWin.style.opacity = t >= 3.8 ? "1" : "0";

      // Pixel cursor moves purposefully across windows to CTA button
      if (cursorEl) {
        let cx = 80;
        let cy = 65;
        if (t < 2.2) {
          const p = easeInOut(clamp(t / 2.0));
          cx = 80 + p * 390;
          cy = 65 + p * 210;
        } else if (t < 3.8) {
          const p = easeInOut(clamp((t - 2.2) / 1.0));
          cx = 470 + p * 20;
          cy = 275 + p * 55;
        } else {
          const p = easeInOut(clamp((t - 3.8) / 0.9));
          cx = 490 - p * 30;
          cy = 330 - p * 35;
        }
        cursorEl.style.transform = `translate(${cx.toFixed(0)}px, ${cy.toFixed(0)}px)`;
      }
    },
    dispose() {
      if (bctx && bgCanvas) bctx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
