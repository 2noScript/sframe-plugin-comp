const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const wallWarm = root.querySelector(".room-wall-warm");
  const floorWarm = root.querySelector(".room-floor-warm");
  const winDawn = root.querySelector(".win-dawn");
  const winSun = root.querySelector(".win-sun");
  const winMtnWarm = root.querySelector(".win-mtn-warm");
  const winStars = root.querySelector(".win-stars");
  const winMoon = root.querySelector(".win-moon");
  const beam = root.querySelector(".room-beam");
  const lampCone = root.querySelector(".lamp-cone");
  const clockHour = root.querySelector(".clock-hour");
  const clockMin = root.querySelector(".clock-min");
  const steam = root.querySelector(".mug-steam");
  const badge = root.querySelector(".room-badge");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      const dawn = smooth(1.0, 5.2, s);

      // Room & sky temperature shift
      wallWarm.setAttribute("opacity", (dawn * 0.92).toFixed(3));
      floorWarm.setAttribute("opacity", (dawn * 0.92).toFixed(3));
      winDawn.setAttribute("opacity", dawn.toFixed(3));
      winMtnWarm.setAttribute("opacity", (dawn * 0.85).toFixed(3));
      winStars.setAttribute("opacity", (1 - smooth(0.8, 3.0, s)).toFixed(3));
      winMoon.setAttribute("opacity", (1 - smooth(1.0, 3.4, s)).toFixed(3));

      // Rising sun inside clipped window
      const sunY = mix(275, 165, smooth(1.4, 5.4, s));
      winSun.setAttribute("cy", sunY.toFixed(2));

      // Morning sunbeam sweeps into the room while desk lamp dims
      beam.setAttribute("opacity", smooth(1.8, 5.2, s).toFixed(3));
      lampCone.setAttribute("opacity", mix(0.28, 0.05, dawn).toFixed(3));

      // Clock hands: 02:00 -> 07:00
      const hoursElapsed = mix(2, 7, smooth(0.2, 5.6, s));
      const hourDeg = hoursElapsed * 30;
      const minDeg = hoursElapsed * 360;
      clockHour.setAttribute("transform", `rotate(${hourDeg.toFixed(1)})`);
      clockMin.setAttribute("transform", `rotate(${minDeg.toFixed(1)})`);

      // Subtle rising coffee steam wave
      const sy = Math.sin(s * 3.2) * 3;
      steam.setAttribute("transform", `translate(0 ${sy.toFixed(2)})`);
      steam.setAttribute("opacity", (0.45 + 0.25 * Math.sin(s * 2.5)).toFixed(3));

      // Digital time badge
      const totalMins = Math.round(hoursElapsed * 60);
      const hh = String(Math.floor(totalMins / 60)).padStart(2, "0");
      const mm = String(totalMins % 60).padStart(2, "0");
      badge.textContent = `${hh}:${mm} AM`;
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
