const seeded = (i) => {
  const w = Math.sin(i * 259.831 + 19.35) * 56168.31;
  return w - Math.floor(w);
};

export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required");

  // Pre-build static cyanotype brushed-edge mask & watercolor paper
  const bg = document.createElement("canvas");
  bg.width = canvas.width;
  bg.height = canvas.height;
  const bctx = bg.getContext("2d");

  // Cream watercolor paper
  bctx.fillStyle = "#eeeae0";
  bctx.fillRect(0, 0, bg.width, bg.height);
  for (let i = 0; i < 1600; i++) {
    bctx.fillStyle = i % 2 === 0 ? "rgba(110, 96, 72, 0.04)" : "rgba(255, 255, 255, 0.06)";
    bctx.fillRect(seeded(i) * bg.width, seeded(i + 3000) * bg.height, 2, 2);
  }

  // Brushed Prussian-blue print area (x: 42..918, y: 24..516)
  bctx.save();
  bctx.beginPath();
  bctx.moveTo(46, 26);
  for (let x = 46; x <= 914; x += 6) {
    const jitter = (seeded(x * 0.37) - 0.5) * 10;
    bctx.lineTo(x, 26 + jitter);
  }
  for (let y = 26; y <= 512; y += 6) {
    const jitter = (seeded(y * 0.41 + 99) - 0.5) * 12;
    bctx.lineTo(914 + jitter, y);
  }
  for (let x = 914; x >= 46; x -= 6) {
    const drip = seeded(x * 0.19 + 500) > 0.88 ? 16 * seeded(x + 700) : 0;
    bctx.lineTo(x, 512 + (seeded(x * 0.5 + 200) - 0.5) * 10 + drip);
  }
  for (let y = 512; y >= 26; y -= 6) {
    const jitter = (seeded(y * 0.43 + 333) - 0.5) * 12;
    bctx.lineTo(46 + jitter, y);
  }
  bctx.closePath();
  bctx.clip();

  const waterGrad = bctx.createLinearGradient(0, 20, 0, 520);
  waterGrad.addColorStop(0, "#5a7eb0");
  waterGrad.addColorStop(0.28, "#24477e");
  waterGrad.addColorStop(1, "#16305e");
  bctx.fillStyle = waterGrad;
  bctx.fillRect(0, 0, bg.width, bg.height);

  // Shaggy dark brush rim
  bctx.strokeStyle = "#10244a";
  bctx.lineWidth = 8;
  bctx.stroke();

  // Photogram fern/algae silhouettes on left & right edges
  bctx.fillStyle = "rgba(230, 238, 246, 0.2)";
  for (let side = 0; side < 2; side++) {
    const bx = side === 0 ? 54 : 906;
    const dir = side === 0 ? 1 : -1;
    for (let f = 0; f < 11; f++) {
      const fy = 120 + f * 34;
      bctx.beginPath();
      bctx.ellipse(bx + dir * (16 + seeded(f + side * 20) * 26), fy, 26, 6, dir * (-0.35 + seeded(f) * 0.2), 0, Math.PI * 2);
      bctx.fill();
    }
  }
  bctx.restore();

  function drawWhale(x, y, angle, scale, alpha, isHero = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;

    // Square-headed body tapering to forked tail (facing up at angle=0)
    ctx.fillStyle = isHero ? "#f2f6fb" : "#dce8f5";
    ctx.beginPath();
    ctx.moveTo(-22, -48);
    ctx.quadraticCurveTo(0, -56, 22, -48);
    ctx.lineTo(20, 12);
    ctx.lineTo(8, 56);
    ctx.lineTo(22, 74);
    ctx.lineTo(2, 64);
    ctx.lineTo(0, 62);
    ctx.lineTo(-2, 64);
    ctx.lineTo(-22, 74);
    ctx.lineTo(-8, 56);
    ctx.lineTo(-20, 12);
    ctx.closePath();
    ctx.fill();

    // Pectoral fins
    ctx.beginPath();
    ctx.ellipse(-24, -10, 12, 5, -0.5, 0, Math.PI * 2);
    ctx.ellipse(24, -10, 12, 5, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Wood-grain / skin vein lines
    ctx.strokeStyle = "#24477e";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-10, -28);
    ctx.quadraticCurveTo(-6, 8, -3, 40);
    ctx.moveTo(8, -24);
    ctx.quadraticCurveTo(5, 10, 2, 42);
    ctx.stroke();

    // Eye & mouth
    ctx.fillStyle = "#16305e";
    ctx.beginPath();
    ctx.arc(-13, -34, 2.2, 0, Math.PI * 2);
    ctx.arc(13, -34, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  return {
    render(seconds, state) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bg, 0, 0);

      // Slanted god rays inside print area
      ctx.save();
      ctx.beginPath();
      ctx.rect(48, 28, 864, 482);
      ctx.clip();
      for (let r = 0; r < 5; r++) {
        const rx = 180 + r * 145 + Math.sin(seconds * 0.6 + r) * 14;
        const grad = ctx.createLinearGradient(rx, 28, rx + 80, 420);
        grad.addColorStop(0, "rgba(230, 238, 246, 0.16)");
        grad.addColorStop(1, "rgba(230, 238, 246, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(rx - 25, 28);
        ctx.lineTo(rx + 35, 28);
        ctx.lineTo(rx + 120, 440);
        ctx.lineTo(rx + 20, 440);
        ctx.closePath();
        ctx.fill();
      }

      // Water surface foam line
      const surfaceY = 92;
      ctx.strokeStyle = "rgba(230, 238, 246, 0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let x = 50; x <= 910; x += 20) {
        const wy = surfaceY + Math.sin(x * 0.03 + seconds * 2.2) * 3;
        if (x === 50) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();

      // Background sleeping pod
      const pod = [
        { x: 185, y: 248, s: 0.72, a: 0.48 },
        { x: 310, y: 220, s: 0.85, a: 0.65 },
        { x: 645, y: 225, s: 0.82, a: 0.62 },
        { x: 775, y: 256, s: 0.7, a: 0.45 },
      ];
      for (let i = 0; i < pod.length; i++) {
        const w = pod[i];
        const bob = Math.sin(seconds * 1.1 + i * 1.7) * 5;
        drawWhale(w.x, w.y + bob, Math.sin(seconds * 0.7 + i) * 0.04, w.s, w.a, false);
      }

      // Hero whale
      drawWhale(state.hx, state.hy, state.hAngle, 1.08, 0.95, true);

      // Rising air bubbles
      ctx.strokeStyle = "rgba(230, 238, 246, 0.8)";
      ctx.lineWidth = 1.4;
      for (let b = 0; b < 14; b++) {
        const cycle = (seconds * 0.55 + b * 0.19) % 1;
        const bx = state.hx + (seeded(b + 10) - 0.5) * 38 + Math.sin(seconds * 3 + b) * 4;
        const by = state.hy - 40 - cycle * 140;
        if (by > surfaceY && by < 480) {
          ctx.beginPath();
          ctx.arc(bx, by, 2 + (b % 3) * 1.5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    },
    dispose() {
      bg.width = 0;
      bg.height = 0;
    },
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
    float hash(vec2 p) { return fract(sin(dot(p, vec2(17.145, 83.18))) * 51832.913); }
    void main() {
      float grain = pow(hash(floor(uv * vec2(480., 270.))), 10.) * 0.14;
      float dev = smoothstep(0.0, 2.2, seconds);
      float wash = exp(-dot((uv - vec2(0.5, 0.38)) * vec2(1.0, 0.5625), (uv - vec2(0.5, 0.38)) * vec2(1.0, 0.5625)) * 4.5);
      outColor = vec4(0.72, 0.84, 0.94, wash * 0.12 * dev + grain);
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
