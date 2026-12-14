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
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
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
        p = p * 2.05 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 p = (uv - 0.5) * vec2(16.0 / 9.0, 1.0);

      // Concentric water-drop ripple expanding between 1.8s and 4.4s
      float dropT = max(0.0, seconds - 1.8);
      float dist = length(p);
      float ringEnv = exp(-pow((dist - dropT * 0.42) * 8.0, 2.0)) * smoothstep(0.0, 0.4, dropT) * exp(-dropT * 0.7);
      vec2 ripple = normalize(p + 0.0001) * sin((dist - dropT * 0.42) * 42.0) * ringEnv * 0.025;

      vec2 q = p * 1.45 + ripple;
      float w1 = fbm(q + vec2(seconds * 0.05, -seconds * 0.03));
      float w2 = fbm(q + 2.6 * vec2(w1, 1.0 - w1) + vec2(-seconds * 0.04, seconds * 0.035));

      vec3 ivory = vec3(0.953, 0.937, 0.918);      // #F3EFEA
      vec3 blush = vec3(0.910, 0.722, 0.722);      // #E8B8B8
      vec3 roseEarth = vec3(0.831, 0.604, 0.612);  // #D49A9C
      vec3 gold = vec3(0.851, 0.706, 0.353);       // #D9B45A
      vec3 goldHi = vec3(0.957, 0.871, 0.557);     // #F4DE8E

      // Blend ivory and blush/rose swirls
      float pinkMask = smoothstep(0.42, 0.62, w2);
      vec3 pinkCol = mix(blush, roseEarth, smoothstep(0.55, 0.85, w2));
      vec3 col = mix(ivory, pinkCol, pinkMask);

      // Thin metallic gold veins along the pink-ivory boundary
      float vein = exp(-pow((w2 - 0.50) * 32.0, 2.0));
      float vein2 = exp(-pow((w2 - 0.54) * 52.0, 2.0)) * 0.6;
      float shimmer = 0.6 + 0.4 * sin(uv.x * 12.0 + uv.y * 8.0 + seconds * 1.6);
      vec3 goldCol = mix(gold, goldHi, shimmer);
      col = mix(col, goldCol, clamp(vein + vein2, 0.0, 1.0));

      // Wet liquid glaze highlight on ripple crest
      col += vec3(1.0, 0.98, 0.95) * max(0.0, ringEnv) * 0.35;

      // Subtle 8% corner vignette
      float vig = 1.0 - smoothstep(0.65, 1.35, length((uv - 0.5) * vec2(1.2, 1.0)));
      col *= 0.92 + 0.08 * vig;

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
