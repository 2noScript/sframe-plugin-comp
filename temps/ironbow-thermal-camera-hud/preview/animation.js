const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOut = (t) => t * t * (3 - 2 * t);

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
uniform float uHeat;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

vec3 ironbow(float x) {
  x = clamp(x, 0.0, 1.0);
  vec3 c0 = vec3(0.055, 0.015, 0.21);
  vec3 c1 = vec3(0.54, 0.11, 0.42);
  vec3 c2 = vec3(0.92, 0.37, 0.16);
  vec3 c3 = vec3(1.00, 0.96, 0.52);
  if (x < 0.35) return mix(c0, c1, x / 0.35);
  if (x < 0.72) return mix(c1, c2, (x - 0.35) / 0.37);
  return mix(c2, c3, (x - 0.72) / 0.28);
}

void main() {
  vec2 p = vUv * 2.0 - 1.0;
  p.x *= 1.777;

  // Soft blurred human silhouette (head + torso + clenched hands)
  float head = exp(-length((p - vec2(0.0, 0.28)) * vec2(1.25, 1.0)) * 5.2);
  float torso = exp(-length((p - vec2(0.0, -0.35)) * vec2(0.75, 0.65)) * 3.6);
  float hands = exp(-length((p - vec2(0.0, -0.22)) * vec2(1.1, 1.6)) * 6.5);
  float body = clamp(head * 0.9 + torso * 0.75 + hands * 0.65, 0.0, 1.0);

  float pulse = 0.04 * sin(uTime * (3.0 + uHeat * 7.0));
  float temp = body * (0.35 + uHeat * 0.65 + pulse) + 0.06;
  float grain = (hash(floor(vUv * vec2(320.0, 180.0)) + floor(uTime * 18.0)) - 0.5) * 0.05;

  gl_FragColor = vec4(ironbow(temp + grain), 1.0);
}`;

function ironbowHex(t) {
  if (t < 0.35) return "#8a1c6b";
  if (t < 0.72) return "#eb5e28";
  return "#fff685";
}

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  const tcEl = root.querySelector("[data-tc]");
  const pctEl = root.querySelector("[data-pct]");
  const barEl = root.querySelector("[data-bar]");
  const statusEl = root.querySelector("[data-status]");
  const captionEl = root.querySelector("[data-caption]");
  if (!canvas) throw new Error("Missing WebGL Comp canvas");

  const cells = [];
  if (barEl && barEl.childElementCount === 0) {
    for (let i = 0; i < 24; i++) {
      const d = document.createElement("div");
      d.className = "heat-cell";
      barEl.appendChild(d);
      cells.push(d);
    }
  }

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

  const uHeat = gl.getUniformLocation(prog, "uHeat");
  const uTime = gl.getUniformLocation(prog, "uTime");

  return {
    renderFrame({ timeTicks }) {
      const t = timeTicks / ticksPerSecond;

      // Hold ~0.94 until 2.5s, then cool down to ~0.32
      const cool = easeInOut(clamp((t - 2.5) / 2.6));
      const heat = 0.94 - cool * 0.62;

      gl.uniform1f(uHeat, heat);
      gl.uniform1f(uTime, t);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      if (tcEl) {
        const secs = Math.floor(t);
        const frames = Math.floor((t - secs) * 30);
        tcEl.textContent = `00:00:0${secs}:${String(frames).padStart(2, "0")}`;
      }
      if (pctEl) {
        const pct = Math.round(heat * 100);
        pctEl.textContent = `${pct}%`;
        pctEl.style.color = heat < 0.5 ? "#c084fc" : "#fff685";
      }
      if (statusEl) {
        statusEl.textContent = heat < 0.5 ? "CALM" : "ELEVATED STRESS";
      }
      if (captionEl) {
        captionEl.textContent =
          heat < 0.5 ? "BREATHING STEADY · THERMAL COOLING" : "HEART RATE ELEVATED · HANDS CLENCHED";
      }
      const litCount = Math.round(heat * 24);
      for (let i = 0; i < cells.length; i++) {
        cells[i].style.background = i < litCount ? ironbowHex(i / 24) : "rgba(255,255,255,0.14)";
      }
    },
    dispose() {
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
