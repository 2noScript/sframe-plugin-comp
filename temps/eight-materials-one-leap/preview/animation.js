const STYLES = [
  "01 · STAINED GLASS",
  "02 · CROSS-STITCH",
  "03 · ASCII GRID",
  "04 · MOSAIC",
  "05 · LOW-POLY",
  "06 · POINTILLISM",
  "07 · CHARCOAL",
  "08 · THERMAL",
];

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uScene;
uniform float uStyleA;
uniform float uStyleB;
uniform float uMix;
uniform float uFinale;
uniform vec2 uRes;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 styleColor(float id, vec2 uv) {
  vec2 px = 1.0 / uRes;
  vec3 col = texture2D(uScene, uv).rgb;
  float lum = luma(col);

  if (id < 0.5) {
    // 01 Stained Glass
    vec2 cell = floor(uv * vec2(26.0, 15.0));
    vec2 f = fract(uv * vec2(26.0, 15.0)) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / vec2(26.0, 15.0)).rgb;
    float edge = smoothstep(0.42, 0.48, max(abs(f.x), abs(f.y)));
    return mix(sc * (1.15 - length(f) * 0.35), vec3(0.05), edge);
  } else if (id < 1.5) {
    // 02 Cross-Stitch
    vec2 g = vec2(64.0, 36.0);
    vec2 cell = floor(uv * g);
    vec2 f = fract(uv * g) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / g).rgb;
    float d1 = abs(f.x - f.y);
    float d2 = abs(f.x + f.y);
    float xmask = smoothstep(0.16, 0.06, min(d1, d2));
    return mix(vec3(0.12, 0.13, 0.16), sc * 1.15, xmask);
  } else if (id < 2.5) {
    // 03 ASCII Grid
    vec2 g = vec2(68.0, 34.0);
    vec2 cell = floor(uv * g);
    vec2 f = fract(uv * g) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / g).rgb;
    float sl = luma(sc);
    float glyph = step(length(f), 0.15 + sl * 0.35);
    return mix(vec3(0.03, 0.05, 0.08), sc * 1.35, glyph);
  } else if (id < 3.5) {
    // 04 Mosaic
    vec2 g = vec2(36.0, 20.0);
    vec2 cell = floor(uv * g);
    vec2 f = fract(uv * g) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / g).rgb;
    float grout = smoothstep(0.40, 0.46, max(abs(f.x), abs(f.y)));
    return mix(sc * (0.9 + 0.2 * hash(cell)), vec3(0.08, 0.09, 0.11), grout);
  } else if (id < 4.5) {
    // 05 Low-poly facets
    vec2 g = vec2(22.0, 12.0);
    vec2 cell = floor(uv * g);
    vec2 f = fract(uv * g);
    float tri = step(f.x, f.y);
    vec2 cUv = (cell + vec2(0.25 + 0.5 * (1.0 - tri), 0.25 + 0.5 * tri)) / g;
    return texture2D(uScene, cUv).rgb * (0.85 + 0.28 * tri);
  } else if (id < 5.5) {
    // 06 Pointillism
    vec2 g = vec2(60.0, 34.0);
    vec2 cell = floor(uv * g);
    vec2 f = fract(uv * g) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / g).rgb;
    float dotM = smoothstep(0.44, 0.32, length(f));
    return mix(vec3(0.92, 0.89, 0.82), sc * 1.15, dotM);
  } else if (id < 6.5) {
    // 07 Charcoal sketch
    float edge = abs(lum - luma(texture2D(uScene, uv + px * 2.5).rgb)) * 5.0;
    float hatch = step(0.45, fract((uv.x + uv.y) * 55.0 + hash(floor(uv * 220.0)) * 0.25));
    float tone = clamp(lum + (hatch - 0.5) * 0.25 - edge, 0.0, 1.0);
    return mix(vec3(0.11, 0.1, 0.12), vec3(0.93, 0.90, 0.84), tone);
  } else {
    // 08 Thermal Ironbow
    vec3 cold = vec3(0.08, 0.04, 0.26);
    vec3 mid = vec3(0.82, 0.16, 0.42);
    vec3 hot = vec3(1.0, 0.92, 0.35);
    return lum < 0.5 ? mix(cold, mid, lum * 2.0) : mix(mid, hot, (lum - 0.5) * 2.0);
  }
}

void main() {
  if (uFinale > 0.5) {
    float colIdx = floor(vUv.x * 8.0);
    vec3 c = styleColor(colIdx, vUv);
    float sep = smoothstep(0.015, 0.0, abs(fract(vUv.x * 8.0) - 0.5) - 0.485);
    gl_FragColor = vec4(mix(c, vec3(0.04), sep), 1.0);
    return;
  }
  vec3 a = styleColor(uStyleA, vUv);
  vec3 b = styleColor(uStyleB, vUv);
  float scan = step(vUv.x, uMix);
  float glow = smoothstep(0.03, 0.0, abs(vUv.x - uMix)) * step(0.001, uMix) * step(uMix, 0.999);
  gl_FragColor = vec4(mix(a, b, scan) + vec3(1.0, 0.85, 0.4) * glow, 1.0);
}`;

function drawLeapScene(ctx, t) {
  const W = 960;
  const H = 540;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#0b132b");
  bg.addColorStop(0.65, "#1c2541");
  bg.addColorStop(1, "#3a506b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Full glowing moon
  ctx.fillStyle = "#ffe8a3";
  ctx.beginPath();
  ctx.arc(480, 195, 92, 0, Math.PI * 2);
  ctx.fill();

  // Rolling hill + pine trees
  ctx.fillStyle = "#121a2d";
  ctx.beginPath();
  ctx.moveTo(0, 440);
  ctx.quadraticCurveTo(280, 340, 560, 405);
  ctx.quadraticCurveTo(780, 445, 960, 385);
  ctx.lineTo(960, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();

  for (const [px, py, ph] of [
    [130, 400, 75],
    [185, 390, 95],
    [790, 410, 85],
    [845, 400, 105],
  ]) {
    ctx.beginPath();
    ctx.moveTo(px, py - ph);
    ctx.lineTo(px - ph * 0.28, py);
    ctx.lineTo(px + ph * 0.28, py);
    ctx.closePath();
    ctx.fill();
  }

  // Leaping fox across the moon
  const p = (t % 4.8) / 4.8;
  const fx = 220 + p * 520;
  const fy = 290 - Math.sin(p * Math.PI) * 145;
  const tilt = -0.35 + p * 0.7;

  ctx.save();
  ctx.translate(fx, fy);
  ctx.rotate(tilt);
  ctx.fillStyle = "#f97316";
  // Body
  ctx.beginPath();
  ctx.ellipse(0, 0, 42, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  // Head & ears
  ctx.beginPath();
  ctx.arc(40, -10, 14, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(32, -20);
  ctx.lineTo(38, -36);
  ctx.lineTo(44, -20);
  ctx.fill();
  // Bushy tail
  ctx.beginPath();
  ctx.ellipse(-48, 8, 28, 10, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#fff7ed";
  ctx.beginPath();
  ctx.arc(-68, 14, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const tagEl = root.querySelector("[data-tag]");
  const sloganEl = root.querySelector("[data-slogan]");
  if (!canvas) throw new Error("Missing WebGL Comp canvas");

  const sceneCanvas = document.createElement("canvas");
  sceneCanvas.width = 960;
  sceneCanvas.height = 540;
  const sctx = sceneCanvas.getContext("2d");

  const gl = canvas.getContext("webgl2", { preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL2 required");

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

  const uStyleA = gl.getUniformLocation(prog, "uStyleA");
  const uStyleB = gl.getUniformLocation(prog, "uStyleB");
  const uMix = gl.getUniformLocation(prog, "uMix");
  const uFinale = gl.getUniformLocation(prog, "uFinale");
  const uRes = gl.getUniformLocation(prog, "uRes");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      drawLeapScene(sctx, t);

      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sceneCanvas);

      const isFinale = t >= 4.8;
      const stepDur = 0.6;
      const idx = Math.min(7, Math.floor(t / stepDur));
      const nextIdx = Math.min(7, idx + 1);
      const local = (t - idx * stepDur) / stepDur;
      const mixP = idx === nextIdx ? 0 : Math.max(0, (local - 0.72) / 0.28);

      gl.uniform1f(uStyleA, idx);
      gl.uniform1f(uStyleB, nextIdx);
      gl.uniform1f(uMix, mixP);
      gl.uniform1f(uFinale, isFinale ? 1 : 0);
      gl.uniform2f(uRes, 960, 540);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (tagEl) {
        tagEl.style.opacity = isFinale ? "0" : "1";
        tagEl.textContent = STYLES[mixP > 0.5 ? nextIdx : idx];
      }
      if (sloganEl) {
        sloganEl.style.opacity = isFinale ? String(Math.min(1, (t - 4.8) / 0.35)) : "0";
      }
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
