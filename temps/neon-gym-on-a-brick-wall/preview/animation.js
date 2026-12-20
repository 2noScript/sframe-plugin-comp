import { createGymRenderer } from "./graphics.js";

const mix = (a, b, t) => a + (b - a) * t;

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".neon-canvas");
  const renderer = createGymRenderer(canvas);
  const nowText = root.querySelector(".neon-now");
  const athHead = root.querySelector(".ath-head");
  const athPony = root.querySelector(".ath-pony");
  const athBody = root.querySelector(".ath-body");
  const athKb = root.querySelector(".ath-kb");
  const kbTrail = root.querySelector(".kb-trail");
  const repsEl = root.querySelector(".neon-reps");
  const ecg = root.querySelector(".neon-ecg");

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;
      renderer.render();

      // Subtle deterministic neon flicker on "NOW."
      const flicker = Math.sin(s * 37) * Math.sin(s * 13) > 0.88 ? 0.55 : 1.0;
      nowText.setAttribute("opacity", flicker.toFixed(2));

      // 4 kettlebell swing cycles over 6s
      const phase = (s / 1.5) * Math.PI * 2;
      const swing = 0.5 - 0.5 * Math.cos(phase); // 0 = bottom hinge, 1 = top lockout

      const hipX = mix(466, 482, swing);
      const hipY = mix(326, 306, swing);
      const shX = mix(502, 480, swing);
      const shY = mix(274, 248, swing);
      const headX = shX + mix(8, 0, swing);
      const headY = shY - 26;

      athHead.setAttribute("cx", headX.toFixed(1));
      athHead.setAttribute("cy", headY.toFixed(1));
      athPony.setAttribute("d", `M${(headX - 16).toFixed(1)} ${(headY - 4).toFixed(1)} Q${(headX - 38).toFixed(1)} ${(headY - 10 + swing * 8).toFixed(1)} ${(headX - 44).toFixed(1)} ${(headY + 12 + swing * 6).toFixed(1)}`);

      const kbX = shX + mix(-2, 68, swing);
      const kbY = shY + mix(78, 6, swing);
      const path = [
        // Left & right legs
        `M452 406 L${(hipX - 10).toFixed(1)} 356 L${hipX.toFixed(1)} ${hipY.toFixed(1)}`,
        `M508 406 L${(hipX + 12).toFixed(1)} 356 L${hipX.toFixed(1)} ${hipY.toFixed(1)}`,
        // Spine & arm to kettlebell
        `M${hipX.toFixed(1)} ${hipY.toFixed(1)} L${shX.toFixed(1)} ${shY.toFixed(1)}`,
        `M${shX.toFixed(1)} ${(shY + 8).toFixed(1)} L${kbX.toFixed(1)} ${(kbY - 8).toFixed(1)}`,
      ].join(" ");
      athBody.setAttribute("d", path);
      athKb.setAttribute("transform", `translate(${kbX.toFixed(1)} ${kbY.toFixed(1)})`);

      // Glowing kettlebell swing arc trail
      kbTrail.setAttribute("d", `M${(shX - 2).toFixed(1)} ${(shY + 78).toFixed(1)} Q${(shX + 54).toFixed(1)} ${(shY + 58).toFixed(1)} ${(shX + 68).toFixed(1)} ${(shY + 6).toFixed(1)}`);

      // Rep counter increments at top of each swing
      const reps = 10 + Math.floor((s + 0.75) / 1.5);
      repsEl.textContent = String(reps);

      // Pulsing ECG line scale
      const pulse = 1 + Math.max(0, Math.sin(s * 9)) * 0.25;
      ecg.setAttribute("transform", `translate(0 ${(54 * (1 - pulse)).toFixed(1)}) scale(1 ${pulse.toFixed(2)})`);
    },
    dispose() {
      renderer.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
