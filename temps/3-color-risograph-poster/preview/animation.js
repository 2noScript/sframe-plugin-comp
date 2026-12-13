import { mountCanvas, mountShader } from "./graphics.js";

const ns = "http://www.w3.org/2000/svg";
const clamp = (value) => Math.max(0, Math.min(1, value));
const smooth = (value) => clamp(value) ** 2 * (3 - 2 * clamp(value));
const mix = (a, b, amount) => a + (b - a) * amount;

function svg(parent, tag, attributes) {
  const node = parent.ownerDocument.createElementNS(ns, tag);
  for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, String(value));
  parent.appendChild(node);
  return node;
}

function pose(element, x, y, angle = 0, scale = 1) {
  element.setAttribute("transform", `translate(${x} ${y}) rotate(${angle}) scale(${scale})`);
}

function opacity(element, value) {
  element.setAttribute("opacity", String(clamp(value)));
}

function noise(value) {
  const hashed = Math.imul((value ^ 0x931762) >>> 0, 0x45d9f3b);
  return ((hashed ^ (hashed >>> 17)) >>> 0) / 4294967296;
}

const printFields = {
  ribbon: { box: [12, 60, 948, 468], ink: "#2a7aa8", dot: 1.3, grid: 5.8, angle: 75, opacity: .58,
    includes: (x, y) => Math.abs(y - (104 - 28 * Math.sin(x / 138))) < 21 || Math.abs(y - (428 - 25 * Math.sin(x / 138))) < 20 },
  sun: { box: [481, 27, 917, 463], ink: "#f2e030", dot: 1.35, grid: 5, angle: 0, opacity: .63,
    includes: (x, y) => Math.hypot(x - 699, y - 245) < 216 },
  deck: { box: [424, 147, 829, 398], ink: "#f2ede0", dot: .94, grid: 5, angle: 0, opacity: .58 },
  disc: { box: [-100, -100, 100, 100], ink: "#2a7aa8", dot: 1.3, grid: 5.8, angle: 75, opacity: 1,
    includes: (x, y) => Math.hypot(x, y) < 99 },
  speaker: { box: [-19, -19, 19, 19], ink: "#f2ede0", dot: .92, grid: 5, angle: 15, opacity: 1,
    includes: (x, y) => Math.hypot(x, y) < 18 },
  jacket: { box: [7, 4, 230, 219], ink: "#f2ede0", dot: .9, grid: 5, angle: 15, opacity: 1 },
  stamp: { box: [0, 7, 263, 73], ink: "#f2ede0", dot: .88, grid: 5, angle: 0, opacity: 1 },
  shop: { box: [6, 4, 176, 33], ink: "#f2ede0", dot: .92, grid: 5, angle: 75, opacity: .67,
    includes: (x, y) => x >= 17 && x <= 164 || Math.hypot(x - 17, y - 18.5) < 15 || Math.hypot(x - 164, y - 18.5) < 15 },
};

function halftone(layer, field) {
  const [left, top, right, bottom] = field.box;
  const diagonal = Math.ceil(Math.hypot(right - left, bottom - top));
  const centerX = (left + right) / 2;
  const centerY = (top + bottom) / 2;
  const angle = field.angle * Math.PI / 180;
  const sin = Math.sin(angle);
  const cos = Math.cos(angle);
  let path = "";
  for (let row = -diagonal / 2; row <= diagonal / 2; row += field.grid) {
    for (let col = -diagonal / 2; col <= diagonal / 2; col += field.grid) {
      const x = centerX + col * cos - row * sin;
      const y = centerY + row * cos + col * sin;
      if (x < left || x > right || y < top || y > bottom || (field.includes && !field.includes(x, y))) continue;
      const r = field.dot * (.79 + noise(Math.round(x * 19 + y * 23)) * .29);
      const size = r.toFixed(2);
      path += `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${size} ${size} 0 1 0 ${(2 * r).toFixed(2)} 0a${size} ${size} 0 1 0 ${(-2 * r).toFixed(2)} 0Z`;
    }
  }
  svg(layer, "path", { d: path, fill: field.ink, opacity: field.opacity });
}

function mountIllustration(root, { ticksPerSecond }) {
  const find = (layer) => {
    const element = root.querySelector(`[data-${layer}]`);
    if (!element) throw new Error(`Risograph preview is missing the ${layer} element`);
    return element;
  };
  for (const layer of root.querySelectorAll("[data-dots]")) {
    halftone(layer, printFields[layer.getAttribute("data-dots")]);
  }
  const press = find("riso-press");
  const inks = find("color-shift");
  const disc = find("riso-disc");
  const shine = find("riso-shine");
  const grooves = find("riso-grooves");
  const arm = find("riso-arm");
  const jacket = find("riso-sleeve");
  const hand = find("riso-hand");
  const speakers = Array.from(root.querySelectorAll("[data-riso-speaker]"));
  if (speakers.length !== 2) throw new Error("Risograph preview requires two speakers");
  const notes = find("riso-notes");
  const title = find("riso-title");
  const titleShadow = find("title-shadow");
  const titleCopy = find("title-copy");
  const stamp = find("riso-stamp");
  const shop = find("riso-shop");
  const grain = find("riso-grain");

  for (let radius = 42; radius < 98; radius += 2.05) {
    svg(grooves, "circle", {
      r: radius, fill: "none", stroke: radius % 3.1 < 1.8 ? "#e8603a" : "#f2ede0",
      opacity: radius % 5.8 < 1.9 ? .48 : .19, "stroke-width": .64,
    });
  }
  const notesMarks = Array.from({ length: 4 }, (_, index) => {
    const group = svg(notes, "g", {});
    svg(group, "path", {
      d: index % 2 ? "M0 21c-8 2-11-5-3-9l5-1V-5l15-4V8l-2 3c-8 7-16-2-1-5V-5L4-2v20Z" : "M0 22c-8 3-12-5-4-9l5-1V-7q13-1 16 12q-7-8-12-6v20Z",
      fill: "#f2e030", stroke: "#2a7aa8", "stroke-width": 2, "stroke-linejoin": "round",
    });
    return group;
  });
  for (let index = 0; index < 690; index += 1) {
    const x = noise(index * 117 + 1) * 960;
    const y = noise(index * 311 + 7) * 540;
    svg(grain, "ellipse", {
      cx: x, cy: y, rx: .25 + noise(index + 19) * 1.7, ry: .3 + noise(index + 93) * .8,
      fill: index % 3 === 0 ? "#2a3a40" : "#f2ede0", opacity: .19 + noise(index + 73) * .3,
    });
  }

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond * (8 / 6);
      const placed = smooth((t - .05) / 1.43);
      const clear = smooth((t - 1.46) / .54);
      const jacketExit = smooth((t - 2.02) / .46);
      const zoom = smooth((t - 2.5) / .44) * (1 - smooth((t - 4.5) / .51));
      const jitter = Math.floor(t * 8);
      const misregX = (noise(jitter + 61) - .5) * 4.8;
      const misregY = (noise(jitter + 83) - .5) * 4.8;

      pose(press, mix(0, -395, zoom), mix(0, -202, zoom), mix(-2, .5, zoom), mix(1, 1.67, zoom));
      pose(inks, misregX, misregY);
      pose(grain, Math.sin(jitter) * 2.2, Math.cos(jitter) * 1.17);

      const discX = mix(230, 594, placed);
      const discY = mix(256, 267, placed) - Math.sin(placed * Math.PI) * 94;
      pose(disc, discX, discY, mix(-15, 0, placed) + Math.max(0, t - 1.47) * 198, mix(.9, 1, placed));
      opacity(shine, placed);
      pose(jacket, 115 - jacketExit * 126, 139 + jacketExit * 550, -7 - jacketExit * 11);
      pose(hand, discX - 134 - clear * 513, discY + 38 - clear * 37, mix(-22, 8, placed), .91);
      opacity(hand, 1 - clear);

      const needle = smooth((t - 2.53) / .41);
      pose(arm, 769, 162, mix(-33, 12, needle));
      const pulse = .018 + .026 * Math.max(0, Math.cos((t - 1.5) * Math.PI * 4)) * placed;
      pose(speakers[0], 438, 106, -9, 1 + pulse);
      pose(speakers[1], 831, 112, 9, 1 + pulse);
      for (const [index, note] of notesMarks.entries()) {
        const age = (t - 2.95 - index * .32 + 800) % 1.28;
        opacity(note, needle * Math.sin(Math.PI * age / 1.28));
        pose(note, 704 + age * 114, 255 - age * 114 - index * 8, age * 29 - 11, .77 + age * .31);
      }

      const letters = "QUAY LẠI";
      const visible = Math.floor(clamp((t - 4.82) / .65) * letters.length);
      titleShadow.textContent = letters.slice(0, visible);
      titleCopy.textContent = titleShadow.textContent;
      opacity(title, jacketExit);
      const stampProgress = smooth((t - 5.55) / .28);
      pose(stamp, 68, 177, -5 + (1 - stampProgress) * 4, .73 + .27 * stampProgress);
      opacity(stamp, stampProgress);
      const shopProgress = smooth((t - 6.06) / .3);
      pose(shop, 83, 308 + (1 - shopProgress) * 14, 0, .87 + .13 * shopProgress);
      opacity(shop, shopProgress);
    },
  };
}

export function mount(root, options) {
  const illustration = mountIllustration(root, options);
  const paint = mountCanvas(root.querySelector(".template-painted-layer"));
  const shader = mountShader(root.querySelector(".template-shader-layer"));
  return {
    renderFrame(frame) {
      const seconds = frame.timeTicks / options.ticksPerSecond;
      paint.render(seconds);
      shader.render(seconds);
      return illustration.renderFrame(frame);
    },
    dispose() {
      illustration.dispose?.();
      shader.dispose();
    },
  };
}
