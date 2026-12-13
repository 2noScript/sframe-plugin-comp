import * as THREE from "three";

const clamp = (value) => THREE.MathUtils.clamp(value, 0, 1);
const mix = THREE.MathUtils.lerp;
const ease = (seconds, from, until) => {
  const progress = clamp((seconds - from) / (until - from));
  return progress * progress * (3 - 2 * progress);
};
const random = (index) => {
  const value = Math.sin(index * 218.47 + 19.53) * 15731.743;
  return value - Math.floor(value);
};

export function mount(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#422e46");
  const camera = new THREE.PerspectiveCamera(36, canvas.width / canvas.height, .05, 160);
  const key = new THREE.DirectionalLight("#fff0dd", 2.55);
  key.position.set(-5, 9, 6);
  scene.add(key, new THREE.HemisphereLight("#eef2ff", "#6a546d", 1.45));

  const materials = new Map();
  const shaderMaterials = new Set();
  function matte(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color }));
    return materials.get(color);
  }
  function mesh(geometry, material, x = 0, y = 0, z = 0, parent = scene) {
    const item = new THREE.Mesh(geometry, typeof material === "string" ? matte(material) : material);
    item.position.set(x, y, z);
    parent.add(item);
    return item;
  }
  const box = (w, h, d, material, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), material, x, y, z, parent);
  const ball = (r, material, x, y, z, parent) => mesh(new THREE.SphereGeometry(r, 32, 18), material, x, y, z, parent);
  const cylinder = (r1, r2, h, material, x, y, z, parent, segments = 32) => mesh(new THREE.CylinderGeometry(r1, r2, h, segments), material, x, y, z, parent);
  const torus = (r, width, material, x, y, z, parent, arc = Math.PI * 2) => mesh(new THREE.TorusGeometry(r, width, 10, 48, arc), material, x, y, z, parent);
  function group(x, y, z, parent = scene) {
    const result = new THREE.Group();
    result.position.set(x, y, z);
    parent.add(result);
    return result;
  }
  function view(x, y, z, targetX = 0, targetY = 0, targetZ = 0) {
    camera.position.set(x, y, z);
    camera.lookAt(targetX, targetY, targetZ);
  }
  function shader(fragment, color, accent, { transparent = false } = {}) {
    const material = new THREE.ShaderMaterial({
      uniforms: {
        tint: { value: new THREE.Color(color) },
        accent: { value: new THREE.Color(accent) },
        seconds: { value: 0 },
      },
      vertexShader: `
        varying vec2 vSurface;
        varying vec3 vDirection;
        void main() {
          vSurface = uv;
          vDirection = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 tint;
        uniform vec3 accent;
        uniform float seconds;
        varying vec2 vSurface;
        varying vec3 vDirection;
        ${fragment}
      `,
      transparent,
      side: THREE.DoubleSide,
      depthWrite: !transparent,
    });
    shaderMaterials.add(material);
    return material;
  }

  const street = shader(`void main() {
    float band = smoothstep(.0,.38,vSurface.y) * (1.-smoothstep(.52,1.0,vSurface.y));
    float stones = smoothstep(.48,.52, sin(vSurface.x*125.0)) * smoothstep(.26,.51, sin(vSurface.y*95.0));
    gl_FragColor = vec4(mix(accent,tint,.46+.39*band+.09*stones*band),1.);
    #include <colorspace_fragment>
  }`, "#a96f60", "#322839");
  box(15,.25,8,street,0,-.15,-.4);
  box(5.4,3.3,2.4,"#9d655b",.6,1.65,-1.25);
  for (let column = 0; column < 16; column++) {
    box(.32,.11,1.5,column%2 ? "#bb4c51" : "#eed0a6",-1.90 + column*.33,2.15,.52).rotation.x = -.16;
  }
  for (let column = 0; column < 6; column++) {
    box(.45,.56,.065,"#f8bc70",-1.47+column*.81,2.75,-.005);
    ball(.083,"#ffde91",-2+column*.97,2.12,.95);
  }
  box(2.92,1.76,.16,"#4c3541",.52,.95,.08);
  const hearth = shader(`void main(){
    vec2 p=(vSurface-.5)*2.;
    float flame = exp(-(p.x*p.x*7.+(p.y+.38+.12*sin(seconds*8.))* (p.y+.38+.12*sin(seconds*8.))*3.));
    gl_FragColor=vec4(mix(tint,accent,pow(flame,.7)),1.);
    #include <colorspace_fragment>
  }`,"#3b272c","#f99844");
  box(2.68,1.5,.17,hearth,.53,.83,.16);
  for (const x of [-3.7,3.8]) {
    cylinder(.43,.43,.12,"#9b7361",x,.70,1.15);
    cylinder(.06,.09,.68,"#6b5665",x,.34,1.15);
  }
  function pose(time) {
    const push=ease(time,.2,5.8);
    view(mix(5.5,1.8,push),mix(4.6,2.1,push),mix(10.8,6.25,push),.46,1.28,.1);
  }

  return {
    renderFrame({ timeTicks }) {
      const seconds = timeTicks / ticksPerSecond;
      for (const material of shaderMaterials) material.uniforms.seconds.value = seconds;
      pose(seconds);
      renderer.render(scene, camera);
    },
    dispose() {
      const usedMaterials = new Set();
      scene.traverse(object => {
        object.geometry?.dispose();
        if (object.material) usedMaterials.add(object.material);
      });
      for (const material of usedMaterials) material.dispose();
      renderer.dispose();
    },
  };
}
