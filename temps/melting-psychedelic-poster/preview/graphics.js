export function mountShader(canvas) {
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
    precision highp float; in vec2 uv; uniform float seconds; out vec4 outColor;
    void main() {
      vec2 p = (uv - 0.5) * vec2(1.777, 1.0);
      float r = length(p);
      float melt = smoothstep(1.2, 2.6, seconds);
      float a = atan(p.y, p.x) + melt * (2.6 * exp(-r * 1.4) + sin(seconds * 2.2) * 0.6);
      vec2 wp = vec2(cos(a), sin(a)) * r + vec2(sin(uv.y * 8.0 + seconds * 2.5), cos(uv.x * 8.0 - seconds * 2.0)) * 0.06;
      float checker = step(0.0, sin(wp.x * 16.0) * sin(wp.y * 16.0));
      vec3 c1 = mix(vec3(0.88, 0.13, 0.54), vec3(0.66, 0.91, 0.23), checker);
      float swirl = 0.5 + 0.5 * sin(r * 18.0 - seconds * 3.5 + a * 4.0);
      vec3 c2 = mix(vec3(0.23, 0.10, 0.42), vec3(0.95, 0.54, 0.10), smoothstep(0.35, 0.85, swirl) * 0.55);
      outColor = vec4(mix(c1, c2, melt), 1.0);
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
      gl.uniform1f(uSec, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
