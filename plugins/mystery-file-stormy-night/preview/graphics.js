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
    uniform float flash;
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

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.02;
        a *= 0.5;
      }
      return v;
    }

    void main() {
      float horizon = 0.36;
      vec3 skyTop = vec3(0.039, 0.047, 0.059);     // #0A0C0F
      vec3 skyMid = vec3(0.106, 0.129, 0.157);     // #1B2128
      vec3 cloudCol = vec3(0.227, 0.263, 0.298);   // #3A434C
      vec3 seaTop = vec3(0.071, 0.094, 0.125);     // #121820
      vec3 seaBot = vec3(0.027, 0.035, 0.047);     // #07090C

      vec3 col;
      if (uv.y > horizon) {
        float sy = (uv.y - horizon) / (1.0 - horizon);
        col = mix(skyMid, skyTop, smoothstep(0.1, 0.95, sy));

        // Silver-gray full moon veiled by clouds
        vec2 moonPos = vec2(0.74, 0.72);
        vec2 mp = (uv - moonPos) * vec2(16.0 / 9.0, 1.0);
        float mr = length(mp);
        float moon = smoothstep(0.088, 0.082, mr);
        float halo = exp(-mr * 9.0) * 0.32;
        col += vec3(0.72, 0.75, 0.78) * (moon * 0.75 + halo);

        // Drifting storm clouds
        float clouds = fbm(vec2(uv.x * 4.5 + seconds * 0.06, uv.y * 5.0));
        col = mix(col, cloudCol + flash * 0.25, smoothstep(0.35, 0.78, clouds) * 0.65);
      } else {
        float wy = uv.y / horizon;
        col = mix(seaBot, seaTop, smoothstep(0.0, 1.0, wy));
        float mist = fbm(vec2(uv.x * 5.5 - seconds * 0.14, uv.y * 10.0));
        col += vec3(0.22, 0.26, 0.30) * smoothstep(0.45, 0.85, mist) * 0.22;
      }

      // Slanting rain streaks (~10 degrees)
      vec2 rainUv = uv;
      rainUv.x += rainUv.y * 0.18;
      vec2 rGrid = rainUv * vec2(95.0, 14.0) + vec2(0.0, seconds * 14.0);
      vec2 rCell = floor(rGrid);
      vec2 rF = fract(rGrid);
      float rRnd = hash(rCell);
      float streak = smoothstep(0.12, 0.0, abs(rF.x - 0.5)) * step(0.92, rRnd) * (0.2 + 0.8 * rF.y);
      col += vec3(0.85, 0.90, 0.95) * streak * 0.22;

      // Strong top & bottom vignette
      float vig = smoothstep(0.0, 0.18, uv.y) * (1.0 - smoothstep(0.82, 1.0, uv.y));
      col *= 0.45 + 0.55 * vig;

      outputColor = vec4(clamp(col + flash * 0.35, 0.0, 1.0), 1.0);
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
  const uFlash = gl.getUniformLocation(program, "flash");

  return {
    render(seconds, flash) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uSeconds, seconds);
      gl.uniform1f(uFlash, flash);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
