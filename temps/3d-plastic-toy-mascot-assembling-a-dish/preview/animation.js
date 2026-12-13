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
  scene.background = new THREE.Color("#9b7f9e");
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

  const glossy=new THREE.MeshPhongMaterial({color:"#62728f",shininess:67,specular:"#ffded3"});
  box(14,.19,8,"#8d7291",0,-.13,0);
  const penguin=group(1.55,0,0);
  ball(.78,glossy,0,1.12,0,penguin).scale.set(.82,1.38,.74);
  ball(.60,glossy,0,2.13,0,penguin);
  ball(.52,"#e8d0b9",0,1.25,.31,penguin).scale.set(.9,1.4,.58);
  for(const x of [-.21,.21]){
    ball(.072,"#463d59",x,2.23,.55,penguin);
    ball(.23,"#daa474",x,.16,.35,penguin).scale.set(1.3,.48,.67);
  }
  ball(.22,"#cf976e",0,2.02,.53,penguin).scale.set(1.22,.41,.97);
  cylinder(.39,.34,.38,"#e9d3ba",0,2.78,0,penguin);
  for(const x of [-.29,0,.29])ball(.24,"#ecd8be",x,2.98,0,penguin);
  const wings=[-.73,.73].map(x=>ball(.43,glossy,x,1.32,0,penguin));
  wings.forEach(wing=>wing.scale.set(.42,1.3,.32));
  const pizza=group(-1.02,1.06,.63);
  cylinder(.94,.91,.17,"#dcb078",0,0,0,pizza,44);
  const sauce=cylinder(.87,.86,.062,"#cb7e6c",0,.12,0,pizza,44);
  const cheese=cylinder(.81,.87,.08,"#eec88b",0,.18,0,pizza,44);
  const toppings=Array.from({length:12},(_,i)=>cylinder(.095,.095,.045,i%2?"#ae6867":"#7f9a79",random(i)-.5,.28,random(i+44)-.5,pizza,16));
  function pose(t){
    const rise=ease(t,.2,2.95);
    pizza.position.y=1.12+rise*1.75;
    pizza.rotation.z=mix(-.29,.18,rise);pizza.rotation.x=mix(.15,.97,rise);
    sauce.position.y=.12+2.7*(1-ease(t,.79,2.63));
    cheese.position.y=.18+3.1*(1-ease(t,1.42,3.24));
    toppings.forEach((top,i)=>top.position.y=.26+(2.3+random(i))* (1-ease(t,1.9+i*.1,3.74+i*.11)));
    wings.forEach((wing,i)=>wing.rotation.z=(i?1:-1)*(.31+1.1*Math.sin(rise*Math.PI)));
    view(2.6,3.07,10.37,.14,1.76,0);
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
