function reveal(seconds, start, duration) {
  const progress = Math.max(0, Math.min(1, (seconds - start) / duration));
  return 1 - (1 - progress) ** 3;
}

function createScene(root, { ticksPerSecond }) {
  const glow = root.querySelector(".motion-title__glow");
  const eyebrow = root.querySelector(".motion-title__eyebrow");
  const rule = root.querySelector(".motion-title__rule");
  const title = root.querySelector(".motion-title__title");
  const subtitle = root.querySelector(".motion-title__subtitle");
  if (!rule || !title || !subtitle || !eyebrow || !glow) throw new Error("Missing Motion Title elements");

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      const eyeProgress = reveal(seconds, 0, 0.4);
      const ruleProgress = reveal(seconds, 0.05, 0.5);
      const titleProgress = reveal(seconds, 0.12, 0.65);
      const subtitleProgress = reveal(seconds, 0.35, 0.6);
      const drift = seconds * 4;

      glow.style.transform = `translate(${drift}px, ${drift * 0.5}px)`;
      eyebrow.style.opacity = String(eyeProgress);
      eyebrow.style.transform = `translateY(${(1 - eyeProgress) * 10}px)`;
      rule.style.transform = `scaleX(${ruleProgress})`;
      title.style.opacity = String(0.35 + 0.65 * titleProgress);
      title.style.transform = `translateY(${(1 - titleProgress) * 18}px)`;
      subtitle.style.opacity = String(subtitleProgress);
      subtitle.style.transform = `translateY(${(1 - subtitleProgress) * 16}px)`;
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
