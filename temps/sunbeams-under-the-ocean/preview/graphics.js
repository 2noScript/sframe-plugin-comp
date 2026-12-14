export function mountShader(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: false, premultipliedAlpha: false, preserveDrawingBuffer: true });
  if (!gl) throw new Error("WebGL2 is required for this Comp's shader layer");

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

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    void main() {
      float depth = 1.0 - uv.y;
      vec3 top = vec3(0.498, 0.890, 0.910);    // #7FE3E8
      vec3 mid1 = vec3(0.180, 0.561, 0.651);   // #2E8FA6
      vec3 mid2 = vec3(0.102, 0.361, 0.471);   // #1A5C78
      vec3 deep = vec3(0.024, 0.071, 0.118);   // #06121E

      vec3 col = mix(top, mid1, smoothstep(0.0, 0.25, depth));
      col = mix(col, mid2, smoothstep(0.25, 0.58, depth));
      col = mix(col, deep, smoothstep(0.58, 1.0, depth));

      // Surface caustics band
      float c1 = noise(vec2(uv.x * 9.0 + seconds * 0.35, depth * 12.0 - seconds * 0.2));
      float c2 = noise(vec2(uv.x * 16.0 - seconds * 0.25, depth * 18.0 + seconds * 0.15));
      float caustic = pow(clamp(c1 * c2 * 2.2, 0.0, 1.0), 2.5) * (1.0 - smoothstep(0.0, 0.32, depth));
      col += vec3(0.78, 0.98, 1.0) * caustic * 0.55;

      // Volumetric diagonal god rays fanning from top center-right
      vec2 rayUv = vec2((uv.x - 0.54) / (0.45 + depth * 0.75), depth);
      float rayWave = sin(rayUv.x * 26.0 + seconds * 0.45) * 0.5 + 0.5;
      float rayFine = noise(vec2(rayUv.x * 18.0 - seconds * 0.18, seconds * 0.12));
      float rays = pow(rayWave * 0.6 + rayFine * 0.4, 2.2) * (1.0 - smoothstep(0.08, 0.78, depth));
      col += vec3(0.75, 0.96, 1.0) * rays * 0.24;

      // Drifting marine snow particles
      vec2 pGrid = uv * vec2(120.0, 68.0) + vec2(seconds * 0.6, -seconds * 0.35);
      vec2 pCell = floor(pGrid);
      vec2 pF = fract(pGrid) - 0.5;
      float pRnd = hash(pCell);
      float speck = smoothstep(0.18, 0.02, length(pF)) * step(0.988, pRnd);
      col += vec3(0.85, 0.97, 1.0) * speck * 0.45 * (1.0 - depth * 0.6);

      // Subtle vignette
      float vig = 1.0 - smoothstep(0.62, 1.28, length((uv - 0.5) * vec2(1.2, 1.0)));
      col *= 0.8 + 0.2 * vig;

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
