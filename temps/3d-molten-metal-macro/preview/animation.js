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
  scene.background = new THREE.Color("#392b3b");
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

  const gold=shader(`void main(){
    vec3 n=normalize(vDirection);
    float line=.5+.5*sin(12.*n.x+6.*n.y+seconds*3.7);
    float sheen=pow(max(.0,dot(n,normalize(vec3(-.56,.56,.72)))),10.);
    gl_FragColor=vec4(mix(tint,accent,.14+line*.27+sheen*.52),1.);
    #include <colorspace_fragment>
  }`,"#a75342","#ffe284");
  box(13,.14,7,"#493544",0,-.095,0);
  const crucible=cylinder(1.46,1.19,.33,"#554554",0,.17,0);
  torus(1.38,.052,"#a97367",0,.36,0).rotation.x=Math.PI/2;
  const pool=cylinder(1.18,1.18,.02,gold,0,.37,0);
  const pour=cylinder(.048,.082,2.6,gold,-.48,1.67,0);
  const source=group(-.67,3.02,0);
  cylinder(.53,.41,.23,"#965f66",0,0,0,source);
  box(1.12,.095,.13,"#996968",-.83,0,0,source);
  const ring=torus(.72,.165,gold,0,.36,.1);
  const droplets=Array.from({length:28},(_,i)=>ball(.03+.045*random(i),gold));
  function pose(t){
    const forming=ease(t,1.,3.62);
    const rise=ease(t,3.1,5.41);
    source.rotation.z=-.31-.38*forming;
    pour.visible=t>=.35 && t<=3.3;
    pool.scale.set(.2+.8*forming,1,.2+.8*forming);
    droplets.forEach((drop,i)=>{
      const f=(t*1.35+i*.165)%1, angle=i*2.39;
      drop.visible=t>.63 && t<3.48;
      drop.position.set(-.49+f*Math.cos(angle)*1.81,.38+Math.sin(f*Math.PI)*.84,f*Math.sin(angle)*1.34);
    });
    ring.visible=t>=3.15;
    ring.position.y=.36+rise*1.16;
    ring.rotation.set(-1.28+rise*.61,rise*3,0);
    crucible.rotation.y=t*.15;
    view(3.52,2.62,8.63,.0,1.06,0);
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
