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
    uniform float zoom;
    out vec4 outputColor;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
        u.y
      );
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 4; i++) {
        v += a * noise(p);
        p *= 2.04;
        a *= 0.5;
      }
      return v;
    }

    vec3 palette(float t) {
      vec3 darkRed = vec3(0.54, 0.22, 0.10);
      vec3 orange = vec3(0.88, 0.54, 0.23);
      vec3 gold = vec3(0.96, 0.77, 0.42);
      vec3 hot = vec3(1.00, 0.96, 0.86);
      vec3 c = mix(darkRed, orange, smoothstep(0.0, 0.35, t));
      c = mix(c, gold, smoothstep(0.35, 0.72, t));
      return mix(c, hot, smoothstep(0.72, 1.0, t));
    }

    void main() {
      vec2 center = vec2(0.49, 0.54);
      vec2 aspect = vec2(16.0 / 9.0, 1.0);
      vec2 p = (uv - center) * aspect / zoom;

      float r = length(p);
      float R = 0.165;

      // Gravitational lensing warp for background starfield
      float lens = 1.0 + 0.028 / (r * r + 0.014);
      vec2 lensed = p * lens;
      vec2 starGrid = lensed * 210.0 + vec2(seconds * 0.45, -seconds * 0.22);
      vec2 cell = floor(starGrid);
      vec2 fcell = fract(starGrid) - 0.5;
      float starRand = hash(cell);
      float star = smoothstep(0.24, 0.02, length(fcell)) * step(0.986, starRand);
      float twinkle = 0.65 + 0.35 * sin(seconds * 3.0 + starRand * 30.0);

      vec3 bg = mix(vec3(0.102, 0.110, 0.180), vec3(0.020, 0.024, 0.039), smoothstep(0.05, 0.95, length(p)));
      vec3 col = bg + vec3(0.96, 0.91, 0.84) * star * twinkle * smoothstep(R * 1.05, R * 1.8, r);

      // Rotate slightly for cinematic tilt
      float tilt = -0.14;
      mat2 rot = mat2(cos(tilt), -sin(tilt), sin(tilt), cos(tilt));
      vec2 rp = rot * p;

      // Flat tilted accretion disc
      vec2 dp = vec2(rp.x, rp.y * 3.6);
      float dr = length(dp);
      float angle = atan(dp.y, dp.x);
      float spin = angle + seconds * 1.45 - dr * 6.0;
      float strands = fbm(vec2(spin * 2.2, dr * 14.0));
      float discMask = smoothstep(R * 1.05, R * 1.32, dr) * (1.0 - smoothstep(R * 2.0, R * 3.15, dr));
      float doppler = 1.0 + 0.62 * (-dp.x / max(dr, 0.001));
      float discIntensity = discMask * (0.45 + 0.95 * strands) * doppler;

      // Upper & lower lensed halo arcs behind the event horizon
      float arcR = length(rp);
      float arcAngle = atan(rp.y, rp.x);
      float upperMask = smoothstep(-0.08, 0.18, rp.y / max(arcR, 0.001));
      float arcBand = exp(-pow((arcR - R * 1.24) / 0.036, 2.0)) * (0.35 + 0.65 * upperMask);
      float arcStrands = fbm(vec2(arcAngle * 3.2 + seconds * 1.1, arcR * 18.0));
      float arcIntensity = arcBand * (0.4 + 0.8 * arcStrands) * (1.0 + 0.5 * (-rp.x / max(arcR, 0.001)));

      // Photon ring at event horizon edge
      float photon = exp(-pow((r - R * 1.03) / 0.011, 2.0)) * 1.35;

      // Occlusion: front disc crosses over core, back arc stays behind core
      float coreMask = smoothstep(R * 0.96, R * 1.03, r);
      float frontBand = smoothstep(-0.02, 0.04, -rp.y) * smoothstep(R * 1.05, R * 1.25, dr) * discMask;

      vec3 backLight = palette(clamp(arcIntensity * 0.85, 0.0, 1.0)) * arcIntensity * 1.15;
      vec3 frontLight = palette(clamp(discIntensity * 0.95, 0.0, 1.0)) * discIntensity * 1.25;
      vec3 ringLight = vec3(1.0, 0.96, 0.86) * photon;

      col = col * coreMask + backLight * coreMask + ringLight;
      col = mix(col, frontLight + col * 0.35, clamp(frontBand * 1.3 + discMask * coreMask * 0.9, 0.0, 1.0));

      // Soft warm bloom around core
      float bloom = exp(-r * 3.2) * 0.24;
      col += vec3(0.95, 0.56, 0.22) * bloom;

      // Vignette
      float vig = 1.0 - smoothstep(0.6, 1.35, length((uv - 0.5) * vec2(1.25, 1.0)));
      col *= 0.72 + 0.28 * vig;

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
  const uZoom = gl.getUniformLocation(program, "zoom");

  return {
    render(seconds, zoom) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(uSeconds, seconds);
      gl.uniform1f(uZoom, zoom);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
