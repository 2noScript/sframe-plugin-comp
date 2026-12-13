function reveal(seconds, start, duration) {
  const progress = Math.max(0, Math.min(1, (seconds - start) / duration));
  return 1 - (1 - progress) ** 3;
}

export function mount(root, { ticksPerSecond }) {
  const rule = root.querySelector(".motion-title__rule");
  const title = root.querySelector(".motion-title__title");
  const subtitle = root.querySelector(".motion-title__subtitle");
  if (!rule || !title || !subtitle) throw new Error("Missing Motion Title elements");

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      const ruleProgress = reveal(seconds, 0, 0.45);
      const titleProgress = reveal(seconds, 0, 0.65);
      const subtitleProgress = reveal(seconds, 0.3, 0.6);

      rule.style.transform = `scaleX(${ruleProgress})`;
      title.style.opacity = String(0.45 + 0.55 * titleProgress);
      title.style.transform = `translateY(${(1 - titleProgress) * 0.28}em)`;
      subtitle.style.opacity = String(subtitleProgress);
      subtitle.style.transform = `translateY(${(1 - subtitleProgress) * 0.6}em)`;
    },
  };
}
