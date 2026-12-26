const seeded = (i) => {
  const v = Math.sin(i * 193.7 + 11.9) * 43758.5453;
  return v - Math.floor(v);
};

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
      if (r > 0.37) { outColor = vec4(0.0); return; }
      float a = atan(p.y, p.x) + seconds * 0.45;
      float seg = abs(mod(a, 0.523598) - 0.261799);
      float pat = sin(r * 42.0 - seconds * 3.0) * cos(seg * 18.0);
      vec3 base = mix(vec3(1.0, 0.36, 0.58), vec3(0.16, 0.04, 0.27), smoothstep(0.05, 0.36, r));
      vec3 accent = mix(vec3(1.0, 0.82, 0.40), vec3(0.49, 0.88, 1.0), step(0.22, r));
      vec3 col = mix(base, accent, smoothstep(0.35, 0.85, pat) * 0.55);
      outColor = vec4(col, 1.0);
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

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  function drawHeart(x, y, size, color, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(size, size);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0.35);
    ctx.bezierCurveTo(-0.9, -0.25, -0.55, -0.95, 0, -0.45);
    ctx.bezierCurveTo(0.55, -0.95, 0.9, -0.25, 0, 0.35);
    ctx.fill();
    ctx.restore();
  }

  return {
    render(seconds, bloom) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const cx = 480;
      const cy = 270;

      // Floating background hearts
      const bgCols = ["#ff2e74", "#b44cff", "#ff9ab8", "#ffc2d6"];
      for (let i = 0; i < 16; i++) {
        const hx = seeded(i) * 960;
        const hy = ((seeded(i + 40) * 540 - seconds * (28 + (i % 3) * 14)) % 540 + 540) % 540;
        if (Math.hypot(hx - cx, hy - cy) < 215) continue;
        drawHeart(hx, hy, 12 + (i % 4) * 5, bgCols[i % bgCols.length], (seeded(i + 80) - 0.5) * 0.7);
      }

      // Outer lens rim
      ctx.strokeStyle = "#ffc2d6";
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.arc(cx, cy, 206, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 215, 0, Math.PI * 2);
      ctx.stroke();

      // 12-segment symmetrical heart & petal rings
      const segments = 12;
      for (let s = 0; s < segments; s++) {
        const a = (s / segments) * Math.PI * 2 + seconds * 0.45;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(a);
        drawHeart(0, -68 - bloom * 18, 18, "#ffd166", 0);
        drawHeart(0, -118 - bloom * 12, 16, "#ffffff", 0);
        drawHeart(0, -165, 14, "#b44cff", Math.PI);
        ctx.restore();
      }

      // Center hero heart
      const hScale = 38 + Math.sin(seconds * 5) * 3 + bloom * 12;
      drawHeart(cx, cy + 4, hScale, "#ff2e74", 0);
      drawHeart(cx, cy + 2, hScale * 0.52, "#ff9ab8", 0);
    },
    dispose() {},
  };
}
