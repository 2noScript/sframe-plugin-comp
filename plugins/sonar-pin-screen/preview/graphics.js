// 5x7 bitmap for giant "7"
const SEVEN = [
  "11111",
  "00001",
  "00010",
  "00100",
  "01000",
  "01000",
  "01000",
];

const TARGETS = [
  { x: 310, y: 170, t: 0.7 },
  { x: 640, y: 165, t: 1.4 },
  { x: 660, y: 345, t: 2.1 },
  { x: 325, y: 355, t: 2.8 },
  { x: 480, y: 270, t: 3.4 },
];

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  const isSevenPin = (px, py) => {
    const gx = Math.floor((px - 405) / 30);
    const gy = Math.floor((py - 125) / 36);
    if (gx < 0 || gx >= 5 || gy < 0 || gy >= 7) return false;
    return SEVEN[gy][gx] === "1";
  };

  return {
    render(seconds, sevenReveal) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#cfd4d8";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Pinscreen grid
      const step = 18;
      for (let y = 18; y < canvas.height - 12; y += step) {
        for (let x = 18; x < canvas.width - 12; x += step) {
          const raised = sevenReveal > 0.1 && isSevenPin(x, y) ? sevenReveal : 0;
          const wave = Math.max(0, Math.sin(Math.hypot(x - 480, y - 270) * 0.03 - seconds * 4) * 0.25);
          const lift = Math.max(raised, wave * (1 - sevenReveal * 0.6));

          // Drop shadow
          if (lift > 0.15) {
            ctx.fillStyle = `rgba(20, 25, 29, ${0.45 * lift})`;
            ctx.beginPath();
            ctx.arc(x + 4 * lift, y + 5 * lift, 5.5, 0, Math.PI * 2);
            ctx.fill();
          }

          // Pin head
          ctx.fillStyle = lift > 0.5 ? "#f4f7f9" : "#e3e7ea";
          ctx.beginPath();
          ctx.arc(x - 1.5 * lift, y - 1.5 * lift, 5.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = lift > 0.5 ? "#14191d" : "#aeb5ba";
          ctx.lineWidth = lift > 0.5 ? 1.5 : 1;
          ctx.stroke();
        }
      }

      // Teal sonar concentric rings
      ctx.strokeStyle = "#0d7f78";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(480, 270, 195, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.arc(480, 270, 120, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // Orange hit targets
      for (const tg of TARGETS) {
        if (seconds < tg.t) continue;
        const age = Math.min(1, (seconds - tg.t) / 0.4);
        ctx.strokeStyle = `rgba(255, 106, 26, ${0.9 - age * 0.2})`;
        ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.arc(tg.x, tg.y, 18 * age, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#ff6a1a";
        ctx.beginPath(); ctx.arc(tg.x, tg.y, 5, 0, Math.PI * 2); ctx.fill();
      }
    },
    dispose() {},
  };
}

export function mountShader(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL2 is required");

  const compile = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const v = compile(gl.VERTEX_SHADER, `#version 300 es
    in vec2 p; out vec2 uv;
    void main() { uv = vec2(p.x + 1., 1. - p.y) * .5; gl_Position = vec4(p, 0., 1.); }`);
  const f = compile(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float; in vec2 uv; uniform float seconds; out vec4 outColor;
    void main() {
      vec2 p = (uv - 0.5) * vec2(1.777, 1.0);
      float r = length(p);
      if (r > 0.365) { outColor = vec4(0.0); return; }
      float a = atan(p.y, p.x);
      float beam = mod(a - seconds * 2.2, 6.28318);
      float fan = smoothstep(1.1, 0.0, beam) * 0.28;
      float line = smoothstep(0.03, 0.0, beam) * 0.85;
      outColor = vec4(0.05, 0.50, 0.47, fan + line);
    }`);
  const prog = gl.createProgram();
  gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
  gl.deleteShader(v); gl.deleteShader(f);
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uSec = gl.getUniformLocation(prog, "seconds");

  return {
    render(seconds) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(uSec, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
