import { paperSheet, rng } from "paperkit-2d";

const width = 960;
const height = 540;

function progress(seconds, start, duration) {
  const amount = Math.max(0, Math.min(1, (seconds - start) / duration));
  return amount * amount * (3 - 2 * amount);
}

function cutout(paper, x, y, path, drawInk) {
  const layer = document.createElement("canvas");
  layer.width = width;
  layer.height = height;
  const ink = layer.getContext("2d");
  ink.save();
  ink.clip(path);
  ink.drawImage(paper, x, y, width, height);
  if (drawInk) drawInk(ink);
  ink.restore();
  return layer;
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector(".paper-stage");
  if (!canvas) throw new Error("Missing papercraft canvas");
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas 2D is required");

  const sky = paperSheet({ size: 256, color: "#e8bc98", seed: 18, grain: 0.025 });
  const sun = new Path2D();
  sun.ellipse(690, 172, 87, 87, 0, 0, 2 * Math.PI);
  const sunLayer = cutout(paperSheet({ size: 256, color: "#f4d48e", seed: 55 }), 0, 0, sun);
  const hills = [
    { color: "#b58176", line: "#d4a18d", seed: 21, start: 0.1, shape: "M0 345 Q120 258 223 317 T485 319 T770 284 T960 318 V540 H0Z" },
    { color: "#678687", line: "#7d9b97", seed: 31, start: 0.4, shape: "M0 371 Q95 342 231 383 T520 362 T791 358 T960 344 V540 H0Z" },
    { color: "#365967", line: "#648b89", seed: 54, start: 0.7, shape: "M0 454 Q115 416 277 445 T556 416 T778 458 T960 400 V540 H0Z" },
  ].map(({ color, line, seed, start, shape }) => {
    const path = new Path2D(shape);
    const layer = cutout(paperSheet({ size: 256, color, seed }), 0, 0, path, ink => {
      const random = rng(seed);
      ink.strokeStyle = line;
      ink.lineWidth = 2;
      ink.stroke(path);
      for (let index = 0; index < 56; index += 1) {
        const x = random() * width;
        const y = 285 + random() * 220;
        const length = 5 + random() * 12;
        ink.beginPath();
        ink.moveTo(x, y);
        ink.quadraticCurveTo(x + length / 2, y - 2, x + length, y);
        ink.stroke();
      }
    });
    return { layer, start };
  });
  const kite = new Path2D("M0 -55 L38 -13 L0 53 L-38 -13 Z");
  const bows = new Path2D("M-9 -5 L0 0 L9 -5 L9 5 L0 0 L-9 5 Z");
  const kiteColors = ["#a1424f", "#f3db9d", "#34646d"];

  function drawKite(x, y, angle, scale) {
    context.save();
    context.translate(x, y);
    context.rotate(angle);
    context.scale(scale, scale);
    context.fillStyle = kiteColors[0];
    context.fill(kite);
    context.save();
    context.clip(kite);
    context.fillStyle = kiteColors[1];
    context.fill(new Path2D("M0 -58 L39 -13 L0 -7 Z"));
    context.fillStyle = kiteColors[2];
    context.fill(new Path2D("M-41 -15 L0 -7 L0 57 Z"));
    context.restore();
    context.strokeStyle = "#664455";
    context.lineWidth = 2;
    context.beginPath();
    context.moveTo(0, 45);
    context.bezierCurveTo(-20, 87, 24, 114, 5, 162);
    context.stroke();
    context.fillStyle = "#f5e4b3";
    for (const [tailX, tailY] of [[-6, 77], [8, 106], [10, 141]]) {
      context.save();
      context.translate(tailX, tailY);
      context.fill(bows);
      context.restore();
    }
    context.restore();
  }

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      context.clearRect(0, 0, width, height);
      context.drawImage(sky, 0, 0, width, height);
      context.drawImage(sunLayer, 0, 33 * (1 - progress(seconds, 0.1, 1.4)));
      for (const { layer, start } of hills) {
        context.drawImage(layer, 0, 52 * (1 - progress(seconds, start, 0.9)));
      }
      const sway = Math.sin(seconds * 1.45);
      drawKite(390 + sway * 24, 550 - 410 * progress(seconds, 0.8, 2.5), 0.2 + 0.09 * sway, 1.1);
      drawKite(503 - sway * 20, 530 - 310 * progress(seconds, 1.4, 2.5), -0.22, 0.67);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
});
