const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (start, end, t) => {
  const p = clamp((t - start) / (end - start));
  return p * p * (3 - 2 * p);
};

function createScene(root, { ticksPerSecond }) {
  const cam = root.querySelector(".ms-cam");
  const agedTint = root.querySelector(".ms-aged-tint");
  const agedVig = root.querySelector(".ms-aged-vig");
  const cat = root.querySelector(".ms-cat");
  const paws = Array.from(root.querySelectorAll(".paw"));
  const lens = root.querySelector(".ms-lens");
  const caption = root.querySelector(".ms-caption");

  const pawTimes = [0.85, 1.35, 1.85, 2.35];

  return {
    renderFrame({ timeTicks }) {
      const s = timeTicks / ticksPerSecond;

      // Tabby cat walks across manuscript (0.4s -> 2.9s)
      const walk = smooth(0.4, 2.9, s);
      const cx = mix(360, 810, walk);
      const cy = mix(345, 200, walk) - Math.abs(Math.sin(s * 9)) * 7;
      const cAlpha = 1 - smooth(2.6, 3.0, s);
      cat.setAttribute("opacity", cAlpha.toFixed(3));
      cat.setAttribute("transform", `translate(${cx.toFixed(1)} ${cy.toFixed(1)}) rotate(-16)`);

      // Ink paw prints appear behind the cat
      paws.forEach((p, i) => {
        p.setAttribute("opacity", smooth(pawTimes[i], pawTimes[i] + 0.15, s).toFixed(3));
      });

      // 600 years later: parchment yellows & camera zooms onto paw prints (3.2s -> 5.2s)
      const age = smooth(3.1, 4.3, s);
      agedTint.setAttribute("opacity", (age * 0.72).toFixed(3));
      agedVig.setAttribute("opacity", mix(0.35, 0.9, age).toFixed(3));

      const zoom = mix(1.0, 1.32, smooth(3.5, 5.2, s));
      cam.setAttribute("transform", `translate(575 272) scale(${zoom.toFixed(3)}) translate(-575 -272)`);

      const lensP = smooth(3.9, 4.4, s);
      lens.setAttribute("transform", `translate(575 272) scale(${lensP.toFixed(3)})`);

      if (s < 3.1) {
        caption.innerHTML = `<span class="ms-red">IN THE 1400S,</span> A CAT WALKED ACROSS THIS BOOK.`;
      } else {
        caption.innerHTML = `<span class="ms-red">600 YEARS LATER…</span> THE INK PAWS ARE STILL THERE.`;
      }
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
