const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const phoneWrap = root.querySelector(".chat-phone-wrap");
  const bubbles = Array.from(root.querySelectorAll(".bubble"));
  const draft = root.querySelector(".chat-draft");
  const caret = root.querySelector(".chat-caret");
  const hearts = Array.from(root.querySelectorAll(".heart"));

  const excuse = "I'm so busy mom";
  const reply = "coming home now 🏍️";

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Subtle floating perspective tilt on phone
      const ry = -8 + Math.sin(s * 0.9) * 1.4;
      const rx = 3 + Math.cos(s * 0.7) * 1.0;
      phoneWrap.style.transform = `translateY(-50%) perspective(900px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg)`;

      // Message bubbles pop in deterministically
      for (const b of bubbles) {
        const at = Number(b.dataset.at || 0);
        const p = smooth(at, at + 0.28, s);
        b.style.opacity = p.toFixed(3);
        b.style.transform = `translateY(${mix(12, 0, p).toFixed(1)}px) scale(${mix(0.92, 1, p).toFixed(3)})`;
        b.style.display = p > 0.01 ? "flex" : "none";
      }

      // Type -> delete -> retype hesitation beat (3.8s -> 5.25s)
      let text = "";
      if (s >= 3.8 && s < 4.35) {
        const n = Math.floor(((s - 3.8) / 0.55) * excuse.length);
        text = excuse.slice(0, n);
      } else if (s >= 4.35 && s < 4.7) {
        const n = Math.ceil((1 - (s - 4.35) / 0.35) * excuse.length);
        text = excuse.slice(0, Math.max(0, n));
      } else if (s >= 4.7 && s < 5.25) {
        const n = Math.floor(((s - 4.7) / 0.55) * reply.length);
        text = reply.slice(0, n);
      }
      draft.textContent = text;
      caret.style.opacity = s < 5.25 && Math.floor(s * 3.5) % 2 === 0 ? "1" : "0.15";

      // Floating hearts after final message (5.25s -> 6.0s)
      const hPositions = [
        [660, 380, 0.85],
        [720, 340, 1.05],
        [790, 390, 0.78],
      ];
      hearts.forEach((h, i) => {
        const p = smooth(5.25 + i * 0.12, 5.95, s);
        const [bx, by, sc] = hPositions[i];
        const y = mix(by, by - 135, p);
        const x = bx + Math.sin(s * 4 + i * 2) * 14;
        const op = Math.sin(p * Math.PI) * 0.9;
        h.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${sc})`);
        h.setAttribute("opacity", op.toFixed(3));
      });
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
