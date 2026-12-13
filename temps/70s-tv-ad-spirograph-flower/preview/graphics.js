export function mountCanvas(canvas) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is required for this Comp's painted layer");

  const random = index => {
    const wave = Math.sin(index * 259.831 + 19.35) * 56168.31;
    return wave - Math.floor(wave);
  };

  return {
    render(seconds) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#e6bd9b";
      ctx.fillStyle = "#e6bd9b";
      ctx.lineWidth = 0.78;
      ctx.globalAlpha = 1;
      const frame=Math.floor(seconds*12);
      for(let index=0;index<110;index++){
        const x=random(index+frame*305)*480,y=random(index*3+frame+8)*270;
        ctx.globalAlpha=.11+random(index+62)*.22;
        ctx.fillRect(x,y,.70+index%3*.53,.7);
      }
      ctx.globalAlpha=.23;
      ctx.fillRect(random(frame+17)*480,13,.7,239);
      ctx.globalAlpha = 1;
    },
  };
}

export function mountShader(canvas) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, preserveDrawingBuffer: true });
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
    out vec2 position;
    void main() {
      position = vec2(point.x + 1., 1. - point.y) / 2.;
      gl_Position = vec4(point, 0., 1.);
    }
  `);
  const fragment = compile(gl.FRAGMENT_SHADER, `#version 300 es
    precision highp float;
    in vec2 position;
    uniform float seconds;
    out vec4 outputColor;
    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(17.145, 83.18))) * 51832.913);
    }
    vec2 local(vec2 offset, float zoom) {
      return (position - offset) * vec2(1.0, .5625) * zoom;
    }
    float falloff(float x) {
      return smoothstep(.05,.23,x)*(1.-smoothstep(.72,.95,x));
    }
    float ease(float start,float end,float time) {
      return smoothstep(start,end,time);
    }
    vec4 layer() {
      float lines=pow(.5+.5*cos(position.y*1000.),16.);
      float grain=pow(hash(floor(position*vec2(640.,380.))+floor(seconds*24.)),8.);
      vec2 p=local(vec2(.5,.5),1.6);
      return vec4(.34,.23,.31,min(.39,lines*.12+grain*.11+dot(p,p)*.17));
    }
    void main() {
      outputColor = layer();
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
  const clock = gl.getUniformLocation(program, "seconds");

  return {
    render(seconds) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(clock, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    },
  };
}
