const seeded = (i) => {
  const v = Math.sin(i * 197.13 + 23.71) * 43758.5453;
  return v - Math.floor(v);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  // Paint the lacquer artwork once onto offscreen canvas for WebGL RGB-split sampling
  const grad = ctx.createRadialGradient(480, 310, 30, 480, 270, 520);
  grad.addColorStop(0, "#5a140c");
  grad.addColorStop(0.55, "#2a0806");
  grad.addColorStop(1, "#0b0302");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Polishing marks
  ctx.strokeStyle = "rgba(255, 200, 160, 0.045)";
  ctx.lineWidth = 10;
  for (let i = 0; i < 9; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 130 - 100, 0);
    ctx.lineTo(i * 130 + 240, 540);
    ctx.stroke();
  }

  // Double gold lacquer frame
  ctx.strokeStyle = "#b8893a";
  ctx.lineWidth = 3;
  ctx.strokeRect(20, 16, 920, 508);
  ctx.lineWidth = 1;
  ctx.strokeRect(30, 26, 900, 488);

  // Cracked eggshell moon
  const mx = 480;
  const my = 230;
  const mr = 112;
  ctx.save();
  ctx.beginPath();
  ctx.arc(mx, my, mr, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = "#e8dfc6";
  ctx.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
  // Eggshell crack network
  ctx.strokeStyle = "#2a0d08";
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 38; i++) {
    const x = mx - mr + seeded(i) * mr * 2;
    const y = my - mr + seeded(i + 80) * mr * 2;
    ctx.fillStyle = `rgb(${218 + Math.floor(seeded(i + 150) * 26)}, ${206 + Math.floor(seeded(i + 200) * 24)}, ${176 + Math.floor(seeded(i + 250) * 20)})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 26, y + (seeded(i + 10) - 0.5) * 24);
    ctx.lineTo(x + 14, y + 26);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  // Gold-leaf lotus
  const drawPetal = (cx, cy, rx, ry, rot, color) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.strokeStyle = "#5a3810";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, -ry * 0.5, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };
  drawPetal(480, 325, 22, 58, -0.75, "#c8962e");
  drawPetal(480, 325, 22, 58, 0.75, "#c8962e");
  drawPetal(480, 325, 24, 66, -0.38, "#e6b84c");
  drawPetal(480, 325, 24, 66, 0.38, "#e6b84c");
  drawPetal(480, 325, 26, 74, 0, "#f7d774");

  return { dispose() {} };
}

export function mountShader(canvas, sourceCanvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, preserveDrawingBuffer: true });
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
    precision highp float; in vec2 uv; uniform sampler2D tex; uniform float seconds; uniform float split; out vec4 outColor;
    float hash(float n) { return fract(sin(n) * 43758.5453); }
    void main() {
      float band = step(0.82, hash(floor(uv.y * 26.0) + floor(seconds * 14.0))) * split;
      vec2 u = uv + vec2((hash(floor(uv.y * 18.0) + seconds) - 0.5) * 0.05 * band, 0.0);
      float off = split * 0.018;
      float r = texture(tex, u + vec2(off, 0.0)).r;
      float g = texture(tex, u).g;
      float b = texture(tex, u - vec2(off, 0.0)).b;
      float scan = 1.0 - 0.08 * sin(uv.y * 540.0 * 3.14159);
      outColor = vec4(vec3(r, g, b) * scan, 1.0);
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

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);

  const uSec = gl.getUniformLocation(prog, "seconds");
  const uSplit = gl.getUniformLocation(prog, "split");

  return {
    render(seconds, split) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uSec, seconds);
      gl.uniform1f(uSplit, split);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
