import { mountCanvas } from "./graphics.js";

const svgNamespace = "http://www.w3.org/2000/svg";
const cream = "#f8eed8";
const woodColors = ["#a8784c", "#b98a5a", "#9c6a48", "#b07b62", "#b68857", "#a1714f"];

function element(parent, tag, attributes) {
  const node = parent.ownerDocument.createElementNS(svgNamespace, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

function randomWithSeed(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function progress(seconds, start, end) {
  return Math.min(1, Math.max(0, (seconds - start) / (end - start)));
}

function smooth(value) {
  return value * value * (3 - 2 * value);
}

function interpolate(a, b, amount) {
  return a + (b - a) * amount;
}

function translate(node, x, y, angle = 0, scale = 1) {
  node.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${scale})`);
}

function woodGrain(layer) {
  const woodRandom = randomWithSeed(2020);
  const edges = [0, 86, 179, 241, 343, 438, 564, 656, 770, 858, 960];

  for (let index = 0; index < edges.length - 1; index += 1) {
    const left = edges[index];
    const width = edges[index + 1] - left;
    element(layer, "rect", { x: left, y: 0, width, height: 540, fill: woodColors[index % woodColors.length] });
    element(layer, "path", { d: `M${left + 1} 0V540`, stroke: "#5d402c", opacity: .72, "stroke-width": 1.7 });
    element(layer, "path", { d: `M${left + 3} 0V540`, stroke: "#ffe0a5", opacity: .34 });
    for (let grain = 0; grain < 37; grain += 1) {
      const x = left + 4 + woodRandom() * (width - 8);
      const bend = (woodRandom() - .5) * 13;
      const start = -130 + woodRandom() * 270;
      const end = Math.min(555, start + 240 + woodRandom() * 380);
      const y = (start + end) / 2;
      element(layer, "path", {
        d: `M${x} ${start} Q${x + bend} ${y - 65} ${x + bend * .38} ${y} T${x + bend * .13} ${end}`,
        fill: "none",
        stroke: grain % 5 === 0 ? "#f2c48e" : "#522d22",
        "stroke-width": .22 + woodRandom() * 1.55,
        opacity: .07 + woodRandom() * .28,
      });
    }
    if (index % 2 === 1) {
      const x = left + width * .64;
      const y = 53 + woodRandom() * 473;
      for (let ring = 0; ring < 7; ring += 1) {
        const radius = 4 + ring * 1.2;
        element(layer, "ellipse", {
          cx: x, cy: y, rx: radius, ry: radius * 2.9, fill: "none", stroke: "#653a27",
          opacity: .34 - ring * .027, "stroke-width": .85, transform: `rotate(-11 ${x} ${y})`,
        });
      }
    }
  }
}

function scatterBeans(layer) {
  const positions = [
    [94, 365, -31], [116, 379, 40], [91, 390, 62], [79, 416, 29], [103, 421, -45], [128, 399, 14],
    [808, 337, 48], [838, 333, -19], [855, 346, 24], [868, 322, 12],
  ];
  for (const [x, y, angle] of positions) {
    const bean = element(layer, "g", {});
    translate(bean, x, y, angle);
    element(bean, "ellipse", { cx: 2, cy: 4, rx: 14, ry: 8, fill: "url(#latte-shadow)" });
    element(bean, "ellipse", { rx: 10, ry: 6, fill: "url(#latte-bean)", stroke: "#623721", "stroke-width": 1 });
    element(bean, "path", { d: "M-8 1Q-5-2-1 0T8-1", fill: "none", stroke: "#321910", "stroke-width": 1.2 });
    element(bean, "path", { d: "M-6-3Q-2-5 4-3", fill: "none", stroke: "#ca8b5c", opacity: .54 });
  }
  const crumbRandom = randomWithSeed(77);
  for (let index = 0; index < 105; index += 1) {
    const origin = index % 2 === 0 ? [104, 405] : [854, 329];
    const distance = 9 + crumbRandom() * 54;
    const angle = crumbRandom() * Math.PI * 2;
    element(layer, "circle", {
      cx: origin[0] + Math.cos(angle) * distance,
      cy: origin[1] + Math.sin(angle) * distance * .68,
      r: .25 + crumbRandom() * 1.6,
      fill: index % 3 === 0 ? "#f4bb7d" : "#5d3829",
      opacity: .17 + crumbRandom() * .39,
    });
  }
}

function cremaBubbles(layer) {
  const random = randomWithSeed(91);
  for (let index = 0; index < 190; index += 1) {
    const angle = random() * Math.PI * 2;
    const radius = 30 + random() ** .52 * 75;
    element(layer, "circle", {
      cx: radius * Math.cos(angle),
      cy: radius * Math.sin(angle),
      r: .2 + random() * 1.35,
      fill: index % 2 === 0 ? "#ebaf74" : "#502c1d",
      opacity: .12 + random() * .34,
    });
  }
}

function heartPath(amount, radius) {
  let path = "";
  const stepCount = 80;
  for (let step = 0; step < stepCount; step += 1) {
    const angle = step * 2 * Math.PI / stepCount;
    const heartX = Math.sin(angle) ** 3;
    const heartY = -(13 * Math.cos(angle) - 5 * Math.cos(2 * angle) - 2 * Math.cos(3 * angle) - Math.cos(4 * angle)) / 16;
    const x = radius * interpolate(Math.sin(angle), heartX, amount);
    const y = radius * interpolate(-Math.cos(angle), heartY, amount) + 4;
    path += `${step === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`;
  }
  return path + "Z";
}

function leafPair(layer, index) {
  const y = 58 - index * 9.5;
  const width = 15 + 57 * Math.sin(Math.PI * (index + 2) / 17) ** .88;
  const sweep = 10 + index * .68;
  const shape = (side) => `M0 ${y} Q${side * width * .45} ${y - 5} ${side * width} ${y - sweep}
    Q${side * width * .86} ${y - sweep - 9} ${side * width * .63} ${y - sweep - 2}
    Q${side * width * .2} ${y - 7} 0 ${y}Z`;
  const row = element(layer, "g", {});
  const left = element(row, "path", { d: shape(-1), fill: cream, stroke: "#b47b56", "stroke-width": .65 });
  const right = element(row, "path", { d: shape(1), fill: cream, stroke: "#b47b56", "stroke-width": .65 });
  return { row, left, right, y };
}

function steamWisps(layer) {
  return Array.from({ length: 3 }, (_, index) => {
    const puff = element(layer, "g", { opacity: 0 });
    for (const [width, opacity] of [[13, .11], [7, .16], [3, .2]]) {
      element(puff, "path", {
        d: "M2 2C-19-9-23-25-10-36S11-52 7-65", fill: "none",
        stroke: "#fff8e3", "stroke-width": width, opacity,
      });
    }
    return { puff, x: [-84, -56, -27][index] };
  });
}

function mountIllustration(root, { ticksPerSecond }) {
  const find = (name) => {
    const node = root.querySelector(`[data-${name}]`);
    if (!node) throw new Error(`Latte rosetta preview is missing the ${name} layer`);
    return node;
  };

  woodGrain(find("wood-grain"));
  scatterBeans(find("beans"));
  cremaBubbles(find("crema-bubbles"));

  const cup = find("cup");
  const crema = find("crema");
  const foam = find("foam-base");
  const rosetta = find("rosetta");
  const spine = find("rosetta-spine");
  const pitcher = find("pitcher");
  const pastry = find("pastry");
  const closing = find("closing");
  const streams = Array.from(find("milk-stream").querySelectorAll("path"));
  const leaves = Array.from({ length: 14 }, (_, index) => leafPair(rosetta, index));
  const steam = steamWisps(find("steam"));

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond * (8 / 6);
      const settle = smooth(progress(seconds, 5.3, 5.85));
      const cupX = interpolate(521, 392, settle);
      const cupY = interpolate(272, 257, settle);
      translate(cup, cupX, cupY, settle * Math.sin(seconds - 5.8), 1 + settle * .045);
      translate(crema, 0, 0, seconds * 1.8);

      const round = progress(seconds, .6, 1.8);
      const heart = smooth(progress(seconds, 1.8, 2.5));
      const leafProgress = progress(seconds, 3, 4.8);
      foam.setAttribute("d", heartPath(heart, interpolate(1, 39, round)));
      foam.setAttribute("opacity", String(round * (1 - leafProgress)));
      for (const [index, { row, left, right, y }] of leaves.entries()) {
        const spread = smooth(progress(seconds, 3 + index * .119, 3.235 + index * .119));
        row.setAttribute("opacity", String(spread));
        const reach = .12 + spread * .88;
        const sway = Math.sin(index * 1.7) * 2.1 * spread;
        left.setAttribute("transform", `translate(${sway} ${y}) scale(${reach} 1) translate(0 ${-y})`);
        right.setAttribute("transform", `translate(${sway} ${y}) scale(${reach} 1) translate(0 ${-y})`);
      }
      const trace = progress(seconds, 4.8, 5.3);
      const controlX = interpolate(1, -1, trace);
      const controlY = interpolate(70, 16, trace);
      const endX = interpolate(controlX, interpolate(-1, 0, trace), trace);
      const endY = interpolate(controlY, interpolate(16, -73, trace), trace);
      spine.setAttribute("d", trace === 0 ? "" : `M1 70Q${controlX} ${controlY} ${endX} ${endY}`);

      for (const [index, { puff, x }] of steam.entries()) {
        const phase = (seconds / 2.2 + index * .27) % 1;
        translate(puff, x + Math.sin(phase * Math.PI * 2 + index) * 12, -41 - phase * 58, index * 6 - 6, .75 + phase * .42);
        puff.setAttribute("opacity", String(Math.sin(Math.PI * phase) * .7));
      }

      const arrive = smooth(progress(seconds, 0, .56));
      const depart = smooth(progress(seconds, 5.3, 5.82));
      const lift = smooth(progress(seconds, 3, 4.8));
      const pull = progress(seconds, 4.8, 5.3);
      const pitcherX = interpolate(935, 638 - lift * 18, arrive) + depart * 375;
      const pitcherY = interpolate(107, 221 - lift * 58 + pull * 25, arrive) - depart * 114;
      translate(pitcher, pitcherX, pitcherY, -24 - lift * 9 + depart * 22, 1.02);

      const pouring = progress(seconds, .25, .63) * (1 - progress(seconds, 5.24, 5.35));
      const targetY = cupY + interpolate(26, -53, lift) + pull * 81;
      for (const stream of streams) {
        stream.setAttribute("d", `M${pitcherX} ${pitcherY} Q${pitcherX - 39} ${pitcherY + 3} ${cupX + 2} ${targetY}`);
        stream.setAttribute("opacity", String(pouring));
      }

      const serve = smooth(progress(seconds, 5.5, 6.06));
      translate(pastry, interpolate(1116, 727, serve), 354, interpolate(19, -9, serve) + settle * Math.sin(seconds * .7), 1.04);
      const caption = smooth(progress(seconds, 6, 6.4));
      translate(closing, 520, interpolate(520, 448, caption));
      closing.setAttribute("opacity", String(caption));
    },
  };
}

function createScene(root, options) {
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

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
