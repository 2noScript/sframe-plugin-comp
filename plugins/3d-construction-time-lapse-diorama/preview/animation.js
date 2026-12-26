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

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#b8a6a9");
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

  const block=box(5.75,1.25,4.15,"#9a6b58",0,-.65,0);
  box(5.75,.09,4.15,"#99a877",0,.01,0);
  for(let i=0;i<28;i++){
    const y=-1.13+random(i)*1.08;
    box(.44,.055,.024,i%2?"#c0936a":"#805f61",(random(i+92)-.5)*5.3,y,2.08);
  }
  const clouds=Array.from({length:32},(_,i)=>{
    const obj=ball(.26+random(i)*.66,i%2?"#dcd5ca":"#d8c7c4",(random(i+112)-.5)*17,-1.57+(i%4)*.13,(random(i+310)-.5)*13);
    obj.scale.y=.34;
    return {obj,start:obj.position.x};
  });
  const color="#dda95e";
  const crane=group(2.62,0,-.85);
  for(const x of [-.13,.13])for(const z of [-.13,.13])box(.08,4.25,.08,color,x,2.11,z,crane);
  for(let i=0;i<13;i++){
    box(.28,.074,.28,color,0,i*.32,0,crane);
    box(.026,.42,.043,"#b47c58",0,i*.32+.12,.13,crane).rotation.z=.61;
  }
  box(4.14,.17,.17,color,-1.74,4.21,0,crane);
  const cable=box(.029,2.95,.029,"#7d625f",-.35,2.76,-.85);
  const pieces=Array.from({length:4},(_,i)=>{
    const width=2.52-.08*i;
    const floor=group(-.78,.32+i*.654,.18);
    box(width,.24,2.0,"#d9a881",0,-.15,0,floor);
    for(const x of [-1.0,1.0])for(const z of [-.73,.73])box(.18,.60,.18,"#ebcb9d",x,.19,z,floor);
    box(1.6,.50,.043,"#6a7185",0,.19,.81,floor);
    return floor;
  });
  function pose(t){
    const evening=ease(t,2.05,5.8);
    scene.background.set("#bdc1c0").lerp(new THREE.Color("#8e6985"),evening);
    clouds.forEach(({obj,start})=>obj.position.x=start+t*.28);
    pieces.forEach((floor,i)=>floor.position.y=.32+i*.654+3.45*(1-ease(t,.08+i*.83,1.1+i*.90)));
    cable.position.x=1.5-2.14*ease(t,.3,4.51);
    view(7.4-1.73*evening,5.14,10.7,0,1.60,0);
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

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
