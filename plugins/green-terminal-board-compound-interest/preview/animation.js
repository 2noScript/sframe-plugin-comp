const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

// Monthly compound interest: $100/mo at 8%/yr over 25 years -> ~$95,102
function compoundValue(years) {
  const r = 0.08 / 12;
  const n = years * 12;
  if (n <= 0) return 0;
  return 100 * ((Math.pow(1 + r, n) - 1) / r);
}

function createScene(root, { ticksPerSecond }) {
  const cursor = root.querySelector(".term-cursor");
  const yearEl = root.querySelector(".term-year");
  const kpiVal = root.querySelector(".term-kpi-val");
  const curve = root.querySelector(".term-curve");
  const area = root.querySelector(".term-area");
  const dot = root.querySelector(".term-dot");
  const split = root.querySelector(".term-split");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      cursor.style.opacity = Math.floor(s * 3.5) % 2 === 0 ? "1" : "0.15";

      const prog = smooth(0.3, 4.9, s);
      const currentYear = prog * 25;
      const val = Math.round(compoundValue(currentYear));

      yearEl.textContent = `YEAR ${Math.round(currentYear)}`;
      kpiVal.textContent = `$${val.toLocaleString("en-US")}`;

      // Build curve & area up to currentYear
      const steps = 40;
      const maxSteps = Math.max(1, Math.round(prog * steps));
      const pts = [];
      let lastX = 48;
      let lastY = 244;
      for (let i = 0; i <= maxSteps; i++) {
        const t = i / steps;
        const yr = t * 25;
        const v = compoundValue(yr);
        const x = 48 + t * (416 - 48);
        const y = 244 - (v / 95102) * (244 - 36);
        pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`);
        lastX = x;
        lastY = y;
      }
      const d = pts.join(" ");
      curve.setAttribute("d", d);
      area.setAttribute("d", `${d} L${lastX.toFixed(1)} 244 L48 244 Z`);
      dot.setAttribute("cx", lastX.toFixed(1));
      dot.setAttribute("cy", lastY.toFixed(1));

      // Comparison bar reveal
      const splitP = smooth(4.5, 5.2, s);
      split.style.opacity = (0.25 + 0.75 * splitP).toFixed(3);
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
