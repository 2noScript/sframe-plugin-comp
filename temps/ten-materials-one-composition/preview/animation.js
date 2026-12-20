const MATERIALS = [
  "01 · OIL PAINT",
  "02 · LED MATRIX",
  "03 · 1-BIT DITHER",
  "04 · OSCILLOSCOPE",
  "05 · PERLER BEADS",
  "06 · TOPOGRAPHIC",
  "07 · GOLD EMBOSS",
  "08 · GRAFFITI",
  "09 · WOOD MARQUETRY",
  "10 · SAND ART",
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
uniform float uTime;
uniform vec2 uRes;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float luma(vec3 c) {
  return dot(c, vec3(0.299, 0.587, 0.114));
}

vec3 sampleStyle(float id, vec2 uv) {
  vec2 px = 1.0 / uRes;
  vec3 col = texture2D(uScene, uv).rgb;
  float lum = luma(col);

  if (id < 0.5) {
    // 01 Oil paint: directional swirl + impasto
    vec2 dir = vec2(sin(uv.y * 18.0), cos(uv.x * 14.0)) * px * 5.0;
    vec3 c1 = texture2D(uScene, uv + dir).rgb;
    vec3 c2 = texture2D(uScene, uv - dir).rgb;
    return mix(col, (c1 + c2) * 0.52, 0.65) * (0.92 + 0.16 * hash(floor(uv * 240.0)));
  } else if (id < 1.5) {
    // 02 LED Matrix
    vec2 cell = floor(uv * vec2(96.0, 54.0));
    vec2 f = fract(uv * vec2(96.0, 54.0)) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / vec2(96.0, 54.0)).rgb;
    float d = smoothstep(0.42, 0.25, length(f));
    return sc * d * 1.25 + vec3(0.02, 0.03, 0.05);
  } else if (id < 2.5) {
    // 03 1-bit Dither
    vec2 p = floor(uv * uRes * 0.5);
    float bayer = mod(p.x * 3.0 + p.y * 5.0, 4.0) / 4.0;
    float bw = step(bayer, lum);
    return mix(vec3(0.08, 0.09, 0.14), vec3(0.96, 0.94, 0.88), bw);
  } else if (id < 3.5) {
    // 04 Oscilloscope green trace
    float gx = luma(texture2D(uScene, uv + vec2(px.x * 2.0, 0.0)).rgb) - lum;
    float gy = luma(texture2D(uScene, uv + vec2(0.0, px.y * 2.0)).rgb) - lum;
    float edge = clamp(length(vec2(gx, gy)) * 6.0, 0.0, 1.0);
    float scan = 0.82 + 0.18 * sin(uv.y * 220.0);
    return vec3(0.03, 0.08, 0.05) + vec3(0.2, 1.0, 0.45) * (edge + lum * 0.25) * scan;
  } else if (id < 4.5) {
    // 05 Perler beads
    vec2 grid = vec2(72.0, 40.5);
    vec2 cell = floor(uv * grid);
    vec2 f = fract(uv * grid) - 0.5;
    vec3 sc = texture2D(uScene, (cell + 0.5) / grid).rgb;
    float r = length(f);
    float ring = smoothstep(0.46, 0.40, r) * smoothstep(0.12, 0.17, r);
    return mix(vec3(0.12, 0.12, 0.15), sc * 1.15, ring);
  } else if (id < 5.5) {
    // 06 Topographic contour lines
    float q = floor(lum * 10.0) / 10.0;
    float line = smoothstep(0.06, 0.0, abs(fract(lum * 10.0) - 0.5));
    vec3 topo = mix(vec3(0.14, 0.28, 0.36), vec3(0.92, 0.85, 0.65), q);
    return mix(topo, vec3(0.1, 0.12, 0.16), line * 0.75);
  } else if (id < 6.5) {
    // 07 Gold Emboss
    float l1 = luma(texture2D(uScene, uv + px * 3.0).rgb);
    float diff = clamp((lum - l1) * 5.0 + 0.5, 0.0, 1.0);
    return mix(vec3(0.24, 0.16, 0.04), vec3(1.0, 0.86, 0.42), diff);
  } else if (id < 7.5) {
    // 08 Graffiti posterize + edge
    vec3 post = floor(col * 4.0) / 4.0;
    float edge = step(0.18, abs(lum - luma(texture2D(uScene, uv + px * 2.0).rgb)));
    return mix(post * 1.2, vec3(0.05), edge);
  } else if (id < 8.5) {
    // 09 Wood Marquetry
    float grain = 0.86 + 0.14 * sin(uv.x * 90.0 + sin(uv.y * 12.0) * 3.0);
    return col * vec3(1.05, 0.88, 0.68) * grain;
  } else {
    // 10 Sand Art
    float n = hash(floor(uv * 320.0));
    float edge = clamp(abs(lum - luma(texture2D(uScene, uv + px * 2.5).rgb)) * 5.5, 0.0, 1.0);
    return vec3(0.12, 0.09, 0.07) + vec3(0.95, 0.78, 0.48) * (edge * 0.85 + lum * 0.35) * (0.75 + 0.4 * n);
  }
}

void main() {
  vec3 a = sampleStyle(uStyleA, vUv);
  vec3 b = sampleStyle(uStyleB, vUv);
  float blind = step(fract(vUv.y * 10.0), uMix);
  gl_FragColor = vec4(mix(a, b, blind), 1.0);
}`;

function drawBaseScene(ctx, t) {
  const W = 960;
  const H = 540;
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#1d3557");
  sky.addColorStop(0.55, "#e76f51");
  sky.addColorStop(1, "#f4a261");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun disc
  ctx.fillStyle = "#ffe6a7";
  ctx.beginPath();
  ctx.arc(480, 260, 88, 0, Math.PI * 2);
  ctx.fill();

  // Layered mountains
  ctx.fillStyle = "#264653";
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.lineTo(180, 220);
  ctx.lineTo(360, 360);
  ctx.lineTo(580, 200);
  ctx.lineTo(790, 340);
  ctx.lineTo(960, 250);
  ctx.lineTo(960, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#162936";
  ctx.beginPath();
  ctx.moveTo(0, 470);
  ctx.lineTo(250, 320);
  ctx.lineTo(500, 430);
  ctx.lineTo(740, 300);
  ctx.lineTo(960, 420);
  ctx.lineTo(960, 540);
  ctx.lineTo(0, 540);
  ctx.closePath();
  ctx.fill();

  // Hot-air balloon rising gently
  const bx = 480 + Math.sin(t * 1.4) * 14;
  const by = 215 - (t / 6.0) * 32;
  ctx.save();
  ctx.translate(bx, by);
  ctx.rotate(Math.sin(t * 1.2) * 0.04);

  const bGrad = ctx.createRadialGradient(-12, -16, 6, 0, 0, 48);
  bGrad.addColorStop(0, "#ffd166");
  bGrad.addColorStop(1, "#e63946");
  ctx.fillStyle = bGrad;
  ctx.beginPath();
  ctx.arc(0, -18, 42, Math.PI * 0.85, Math.PI * 0.15);
  ctx.lineTo(14, 28);
  ctx.lineTo(-14, 28);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#f1faee";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, 28);
  ctx.lineTo(-8, 44);
  ctx.moveTo(10, 28);
  ctx.lineTo(8, 44);
  ctx.stroke();

  ctx.fillStyle = "#8d5524";
  ctx.fillRect(-12, 44, 24, 16);
  ctx.restore();
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const tagEl = root.querySelector("[data-tag]");
  const progEl = root.querySelector("[data-progress]");
  if (!canvas) throw new Error("Missing WebGL Comp canvas");

  const segs = [];
  if (progEl && progEl.childElementCount === 0) {
    for (let i = 0; i < 10; i++) {
      const s = document.createElement("div");
      s.className = "mat-seg";
      progEl.appendChild(s);
      segs.push(s);
    }
  }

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
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uRes = gl.getUniformLocation(prog, "uRes");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;
      drawBaseScene(sctx, t);

      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sceneCanvas);

      const stepDur = 0.6;
      const idx = Math.min(9, Math.floor(t / stepDur));
      const nextIdx = Math.min(9, idx + 1);
      const local = (t - idx * stepDur) / stepDur;
      const mixP = idx === nextIdx ? 0 : Math.max(0, (local - 0.72) / 0.28);

      gl.uniform1f(uStyleA, idx);
      gl.uniform1f(uStyleB, nextIdx);
      gl.uniform1f(uMix, mixP);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uRes, 960, 540);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      const activeIdx = mixP > 0.5 ? nextIdx : idx;
      if (tagEl) tagEl.textContent = MATERIALS[activeIdx];
      for (let i = 0; i < segs.length; i++) {
        segs[i].classList.toggle("active", i === activeIdx);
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
