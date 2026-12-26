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
    uniform float glitch;
    out vec4 outputColor;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    void main() {
      // VHS horizontal tracking tear
      float band = step(0.86, sin(uv.y * 22.0 + seconds * 18.0));
      vec2 gUv = uv + vec2(band * glitch * 0.04 * sin(seconds * 43.0), 0.0);

      vec3 skyTop = vec3(0.243, 0.290, 0.251);    // #3E4A40
      vec3 skyBot = vec3(0.369, 0.416, 0.369);    // #5E6A5E
      vec3 grass = vec3(0.173, 0.204, 0.173);     // #2C342C

      vec3 col = gUv.y > 0.26
        ? mix(skyBot, skyTop, smoothstep(0.26, 0.95, gUv.y))
        : mix(vec3(0.082, 0.102, 0.086), grass, smoothstep(0.0, 0.26, gUv.y));

      // VHS scanlines & tape grain
      float scan = 0.88 + 0.12 * sin(uv.y * 540.0 * 3.14159);
      float grain = (hash(floor(uv * vec2(320.0, 180.0)) + floor(seconds * 24.0)) - 0.5) * 0.14;
      col = col * scan + grain;

      // Tracking snow bar
      float snowBar = exp(-pow((uv.y - fract(seconds * 0.7)) * 18.0, 2.0)) * glitch;
      col += hash(uv * 400.0 + seconds) * snowBar * 0.55;

      // Vignette
      float vig = 1.0 - smoothstep(0.5, 1.25, length((uv - 0.5) * vec2(1.2, 1.0)));
      col *= 0.6 + 0.4 * vig;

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
  const uGlitch = gl.getUniformLocation(program, "glitch");

  return {
    render(seconds, glitch) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uSeconds, seconds);
      gl.uniform1f(uGlitch, glitch);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
