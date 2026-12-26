import { mountShader } from "./graphics.js";

const ns = "http://www.w3.org/2000/svg";
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const mix = (a, b, t) => a + (b - a) * t;
const phase = (t, from, until) => smooth((t - from) / (until - from));
const ridgeAnchors = [
  [-25, 341], [19, 328], [74, 328], [125, 306], [179, 309], [218, 285], [260, 284],
  [295, 248], [326, 252], [360, 227], [418, 225], [441, 195], [487, 185], [528, 146],
  [566, 155], [620, 132], [651, 160], [682, 158], [711, 195], [746, 194],
  [775, 222], [821, 240], [860, 281], [910, 288], [967, 330],
];
function spline(points, subdivisions) {
  return points.flatMap((point, index) => {
    if (index === points.length - 1) return [point];
    const previous = points[Math.max(0, index - 1)];
    const next = points[index + 1];
    const after = points[Math.min(points.length - 1, index + 2)];
    return Array.from({ length: subdivisions }, (_, sample) => {
      const t = sample / subdivisions;
      return point.map((value, coordinate) => {
        const a = previous[coordinate];
        const b = value;
        const c = next[coordinate];
        const d = after[coordinate];
        return .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (-a + 3 * b - 3 * c + d) * t ** 3);
      });
    });
  });
}
const ridge = spline(ridgeAnchors, 7);
const road = [[279,399], [327,390], [365,370], [383,348], [417,331], [454,321], [483,307], [502,295]];
const detour = [[502,295], [488,276], [506,262], [547,268], [576,253], [585,226], [609,198], [610,172], [628,158]];

function svg(layer, tag, values) {
  const node = layer.ownerDocument.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(values)) node.setAttribute(key, String(value));
  layer.appendChild(node);
  return node;
}

function noise(value) {
  const n = Math.imul((value ^ 0x61239) >>> 0, 0x45d9f3b);
  return ((n ^ (n >>> 17)) >>> 0) / 4294967296;
}

function slice(points, value) {
  const position = clamp(value) * (points.length - 1);
  const index = Math.min(points.length - 2, Math.floor(position));
  const weight = position - index;
  const [x, y] = points[index];
  const [nextX, nextY] = points[index + 1];
  return [...points.slice(0, index + 1), [mix(x, nextX, weight), mix(y, nextY, weight)]];
}

function line(points) {
  return points.map(([x, y], index) => `${index ? "L" : "M"}${x.toFixed(2)} ${y.toFixed(2)}`).join("");
}

function brush(points) {
  const edge = (direction) => points.map(([x, y], index) => {
    const width = mix(12, 2.4, index / (ridge.length - 1)) * (.7 + noise(index + direction * 971) * .62);
    return [x + direction * width * .15, y + direction * width];
  });
  return line([...edge(-1), ...edge(1).reverse()]) + "Z";
}

function mountIllustration(root, { ticksPerSecond }) {
  const get = (name) => {
    const layer = root.querySelector(`[data-${name}]`);
    if (!layer) throw new Error(`Ink wash preview is missing the ${name} layer`);
    return layer;
  };
  const mist = get("ink-mist");
  const shade = get("ink-mountain-fill");
  const mountain = get("ink-ridge");
  const fibers = get("ink-fibers");
  const dryBrush = svg(fibers, "g", {});
  const path = get("ink-road");
  const alternate = get("ink-detour");
  const stone = get("ink-stone");
  const traveler = get("ink-traveler");
  const tree = get("ink-pine");
  const trunk = get("pine-trunk");
  const canopy = get("pine-canopy");
  const birds = get("ink-birds");
  const wings = Array.from(birds.querySelectorAll("path"));
  const first = get("quote-first");
  const second = get("quote-second");
  const author = get("quote-author");
  const seal = get("ink-seal");
  const paper = get("ink-paper");

  for (let i = 0; i < 850; i += 1) {
    svg(paper, "ellipse", {
      cx: noise(i * 431 + 7) * 960, cy: noise(i * 619 + 12) * 540,
      rx: .17 + noise(i + 92) * 1.25, ry: .19 + noise(i + 56) * .58,
      fill: i % 4 === 0 ? "#faf4db" : "#7f7365", opacity: .11 + noise(i + 31) * .13,
    });
  }
  for (let i = 0; i < 121; i += 1) {
    const [x, y] = slice(ridge, noise(i * 43 + 31)).at(-1);
    const dx = noise(i * 231 + 19) * 12;
    const dy = noise(i * 87 + 7) * 31;
    svg(fibers, "path", {
      d: `M${x - dx} ${y + dy}q${dx * .37} ${-dy * .06} ${dx} ${-dy * .32}`,
      fill: "none", stroke: "#3b382e", opacity: .14 + noise(i + 230) * .48,
      "stroke-width": .4 + noise(i + 235) * 1.2, "stroke-linecap": "round",
    });
  }
  for (let i = 0; i < 105; i += 1) {
    const fraction = noise(i * 327 + 290);
    const [x, y] = slice(ridge, fraction).at(-1);
    const length = 1 + noise(i + 403) * 6;
    svg(dryBrush, "path", {
      d: `M${x} ${y + (noise(i + 630) - .5) * mix(12, 2.9, fraction)}h${length}`,
      fill: "none", stroke: "#c7bfae", opacity: .21 + noise(i + 622) * .27,
      "stroke-linecap": "round", "stroke-width": .4 + noise(i + 634) * 1.25,
    });
  }
  for (let i = 0; i < 92; i += 1) {
    const angle = noise(i * 791 + 3) * 2 * Math.PI;
    const radius = Math.sqrt(noise(i + 622));
    svg(canopy, "ellipse", {
      cx: -5 + Math.cos(angle) * radius * 53,
      cy: -69 + Math.sin(angle) * radius * 21 + Math.cos(angle * 2) * 8,
      rx: 1.6 + noise(i + 121) * 5.5,
      ry: .8 + noise(i * 71) * 2.2,
      opacity: .32 + noise(i + 99) * .56,
    });
  }
  const branches = [[0, 0], [-4, -24], [2, -43], [1, -61], [-7, -86]];
  const show = (element, value) => element.setAttribute("opacity", String(clamp(value)));

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond * (8 / 6);
      mountain.setAttribute("d", brush(slice(ridge, phase(t, 0, 1.2))));
      show(shade, .43 * phase(t, .1, 1.4));
      show(fibers, phase(t, .75, 1.6));
      mist.setAttribute("transform", `translate(${Math.sin(t * .48) * 27} 0)`);
      show(first, phase(t, .35, 1.75));
      show(second, phase(t, 3.54, 4.67));
      show(author, phase(t, 5.6, 6.29));

      path.setAttribute("d", line(slice(road, phase(t, 1.42, 2.39))));
      const bypass = phase(t, 4, 5.64);
      alternate.setAttribute("d", line(slice(detour, bypass)));
      const [travelerX, travelerY] = t < 4
        ? slice(road, phase(t, 1.94, 3.42)).at(-1)
        : slice(detour, bypass * .96).at(-1);
      traveler.setAttribute("transform", `translate(${travelerX} ${travelerY}) rotate(${Math.sin(t * 16) * 3.5}) scale(.64)`);
      show(traveler, phase(t, 1.95, 2.3));

      const roll = phase(t, 2.5, 3.46);
      stone.setAttribute("transform", `translate(${mix(531, 520, roll)} ${mix(170, 305, roll)}) rotate(${mix(-164, 0, roll)}) scale(.81)`);
      show(stone, phase(t, 2.5, 2.7));

      tree.setAttribute("transform", "translate(193 394)");
      trunk.setAttribute("d", line(slice(branches, phase(t, 5.48, 5.83))));
      show(canopy, phase(t, 5.75, 6.2));
      seal.setAttribute("transform", `translate(839 510) rotate(-6) scale(${mix(1.15, .7, phase(t, 6.05, 6.28))})`);
      show(seal, phase(t, 6.05, 6.27));

      const flight = phase(t, 6.25, 8);
      birds.setAttribute("transform", `translate(${286 + flight * 151} ${115 - flight * 39})`);
      show(birds, phase(t, 6.25, 6.63));
      for (const [index, wing] of wings.entries()) {
        const lift = Math.sin(t * 8 + index * 1.13) * 5;
        wing.setAttribute("d", `M${index * 33} ${index * 13}q6 ${lift - 5} 12 3q6 ${lift - 5} 12-4`);
      }
    },
  };
}

function createScene(root, options) {
  const illustration = mountIllustration(root, options);
  const shader = mountShader(root.querySelector(".template-shader-layer"));
  return {
    renderFrame(frame) {
      const seconds = frame.timeTicks / options.ticksPerSecond;
      shader.render(seconds);
      return illustration.renderFrame(frame);
    },
    dispose() {
      illustration.dispose?.();
      shader.dispose();
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
