const rand = (i) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

export function createCaveWall(canvas) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;

  // Pre-render wide limestone wall (1300px wide for smooth camera pan)
  const wall = document.createElement("canvas");
  wall.width = 1320;
  wall.height = H;
  const b = wall.getContext("2d");

  b.fillStyle = "#9a8466";
  b.fillRect(0, 0, wall.width, H);

  // Limestone mottled texture & cracks
  for (let i = 0; i < 600; i++) {
    b.fillStyle = rand(i) > 0.5 ? "rgba(58, 44, 30, 0.14)" : "rgba(232, 217, 192, 0.12)";
    b.beginPath();
    b.ellipse(rand(i * 2) * wall.width, rand(i * 3) * H, 12 + rand(i * 5) * 42, 6 + rand(i * 7) * 20, rand(i) * 3, 0, Math.PI * 2);
    b.fill();
  }
  b.strokeStyle = "rgba(32, 22, 14, 0.35)";
  b.lineWidth = 1.6;
  for (let i = 0; i < 18; i++) {
    const sx = rand(i * 11) * wall.width;
    const sy = rand(i * 13) * H;
    b.beginPath();
    b.moveTo(sx, sy);
    b.lineTo(sx + (rand(i * 17) - 0.5) * 140, sy + (rand(i * 19) - 0.5) * 110);
    b.stroke();
  }

  // Negative handprints in red ochre spray
  [
    [195, 225],
    [255, 265],
    [1060, 210],
  ].forEach(([hx, hy]) => {
    const g = b.createRadialGradient(hx, hy, 8, hx, hy, 42);
    g.addColorStop(0, "rgba(200, 64, 42, 0.72)");
    g.addColorStop(1, "rgba(200, 64, 42, 0)");
    b.fillStyle = g;
    b.beginPath();
    b.arc(hx, hy, 42, 0, Math.PI * 2);
    b.fill();

    b.fillStyle = "#b59d7c";
    b.beginPath();
    b.ellipse(hx, hy + 4, 11, 14, 0, 0, Math.PI * 2);
    b.fill();
    for (let f = -2; f <= 2; f++) {
      b.beginPath();
      b.roundRect(hx + f * 5.2 - 2, hy - 22 + Math.abs(f) * 3, 4, 18, 2);
      b.fill();
    }
  });

  // Spotted bison on right
  b.save();
  b.translate(885, 245);
  b.fillStyle = "#7a4a26";
  b.beginPath();
  b.ellipse(0, 0, 68, 38, -0.1, 0, Math.PI * 2);
  b.fill();
  b.strokeStyle = "#2b1d14";
  b.lineWidth = 3;
  b.stroke();
  b.beginPath();
  b.arc(-62, -6, 22, 0, Math.PI * 2);
  b.fill();
  b.stroke();
  b.restore();

  function drawHorse(targetCtx, x, y, s, flickerPhase) {
    targetCtx.save();
    targetCtx.translate(x, y);

    // 4 overlapping sets of "running" legs (paleolithic motion illusion!)
    const legPoses = [
      [-32, 34, 24, 34],
      [-42, 24, 38, 22],
      [-20, 38, 14, 36],
    ];
    legPoses.forEach((pose, idx) => {
      const active = 0.25 + 0.55 * Math.max(0, Math.sin(s * 5.5 + idx * 2.1));
      targetCtx.strokeStyle = `rgba(168, 50, 30, ${active.toFixed(2)})`;
      targetCtx.lineWidth = 6;
      targetCtx.lineCap = "round";
      targetCtx.beginPath();
      targetCtx.moveTo(-26, 12);
      targetCtx.lineTo(pose[0], pose[1]);
      targetCtx.moveTo(26, 12);
      targetCtx.lineTo(pose[2], pose[3]);
      targetCtx.stroke();
    });

    // Horse body
    targetCtx.fillStyle = "#a8321e";
    targetCtx.strokeStyle = "#2b1d14";
    targetCtx.lineWidth = 3;
    targetCtx.beginPath();
    targetCtx.ellipse(0, 0, 52, 24, -0.08, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    // Neck & head
    targetCtx.beginPath();
    targetCtx.moveTo(-36, -12);
    targetCtx.lineTo(-68, -42);
    targetCtx.lineTo(-84, -28);
    targetCtx.lineTo(-76, -18);
    targetCtx.lineTo(-52, 10);
    targetCtx.closePath();
    targetCtx.fill();
    targetCtx.stroke();

    // Tail
    targetCtx.beginPath();
    targetCtx.moveTo(50, -4);
    targetCtx.quadraticCurveTo(78, 2 + Math.sin(s * 6 + flickerPhase) * 6, 86, 22);
    targetCtx.stroke();
    targetCtx.restore();
  }

  return {
    render(panX, s) {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(wall, panX, 0, W, H, 0, 0, W, H);
      // Hero running horse in center-left of cave wall
      drawHorse(ctx, 520 - panX, 248, s, 0);
      // Smaller companion horse
      ctx.save();
      ctx.globalAlpha = 0.78;
      drawHorse(ctx, 690 - panX, 295, s + 0.8, 1.5);
      ctx.restore();
    },
    dispose() {},
  };
}

export function mountTorchShader(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL2 is required for this Comp's torchlight shader");

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const error = gl.getShaderInfoLog(shader);
      gl.deleteShader(shader);
      throw new Error(error);
    }
    return shader;
  }

  const vertex = compile(gl.VERTEX_SHADER, `#version 300 es
    in vec2 point;
    out vec2 uv;
    void main() {
      uv = point * 0.5 + 0.5;
      gl_Position = vec4(point, 0.0, 1.0);
    }
  `);

  const fragment = compile(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec2 uv;
    uniform float seconds;
    out vec4 outputColor;

    void main() {
      // Flickering torchlight center
      float flick = sin(seconds * 11.0) * 0.012 + cos(seconds * 19.0) * 0.008;
      vec2 torchPos = vec2(0.46 + flick, 0.44 + sin(seconds * 15.0) * 0.01);
      vec2 p = (uv - torchPos) * vec2(16.0 / 9.0, 1.0);
      float d = length(p);

      float glow = exp(-d * 2.45);
      vec3 dark = vec3(0.051, 0.035, 0.024);    // #0D0906
      vec3 mid = vec3(0.788, 0.627, 0.376);     // #C9A060
      vec3 hot = vec3(0.957, 0.867, 0.627);     // #F4DDA0

      vec3 col = mix(dark, mid, smoothstep(0.08, 0.55, glow));
      col = mix(col, hot, smoothstep(0.55, 0.95, glow));

      outputColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `);

  const program = gl.createProgram();
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const error = gl.getProgramInfoLog(program);
    gl.deleteProgram(program);
    throw new Error(error);
  }
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const point = gl.getAttribLocation(program, "point");
  gl.enableVertexAttribArray(point);
  gl.vertexAttribPointer(point, 2, gl.FLOAT, false, 0, 0);

  const uSeconds = gl.getUniformLocation(program, "seconds");

  return {
    render(seconds) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uSeconds, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
