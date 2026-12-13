import { mountCanvas } from "./graphics.js";

// The SVG owns the illustration, layers and timing. All values are source seconds.
const motions = {
  move: ([start, end, x, y, dx, dy], t, ease) =>
    `translate(${x + dx * ease(start, end, t)} ${y + dy * ease(start, end, t)})`,
  drop: ([start, end, x, y, dx, dy], t, ease) => {
    const p = ease(start, end, t);
    const bounce = Math.sin(Math.PI * p) * 12;
    return `translate(${x + dx * p} ${y + dy * p - bounce})`;
  },
  zoom: ([start, end, x, y, from, to], t, ease) => {
    const scale = from + (to - from) * ease(start, end, t);
    return `translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`;
  },
};

function ease(start, end, seconds) {
  const p = Math.max(0, Math.min(1, (seconds - start) / (end - start)));
  return p * p * (3 - 2 * p);
}

function mountIllustration(root, { ticksPerSecond }) {
  const layers = Array.from(root.querySelectorAll("[data-motion]"), (element) => {
    const [kind, ...args] = element.getAttribute("data-motion").split(" ");
    return { element, kind, args: args.map(Number) };
  });
  const strokes = Array.from(root.querySelectorAll("[data-draw]"), (element) => {
    const [start, end, length] = element.getAttribute("data-draw").split(" ").map(Number);
    return { element, start, end, length };
  });

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      for (const { element, kind, args } of layers) {
        if (kind === "fade") {
          element.setAttribute("opacity", String(ease(args[0], args[1], seconds)));
        } else {
          element.setAttribute("transform", motions[kind](args, seconds, ease));
        }
      }
      for (const { element, start, end, length } of strokes) {
        element.setAttribute("stroke-dashoffset", String(length * (1 - ease(start, end, seconds))));
      }
    },
  };
}

export function mount(root, options) {
  const illustration = mountIllustration(root, options);
  const paint = mountCanvas(root.querySelector(".template-painted-layer"));
  return {
    renderFrame(frame) {
      const seconds = frame.timeTicks / options.ticksPerSecond;
      paint.render(seconds);
      return illustration.renderFrame(frame);
    },
    dispose() {
      illustration.dispose?.();
    },
  };
}
