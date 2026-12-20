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
  scene.background = new THREE.Color("#3f3242");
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

  const textureCanvas=document.createElement("canvas");
  textureCanvas.width=768; textureCanvas.height=512;
  const ink=textureCanvas.getContext("2d");
  const painted=new THREE.CanvasTexture(textureCanvas);
  painted.colorSpace=THREE.SRGBColorSpace;
  const clay=new THREE.MeshPhongMaterial({map:painted,shininess:9});
  const profile=[[.52,0],[.43,.32],[.84,.64],[1.17,1.04],[1.23,1.52],[.90,1.93],[.52,2.18],[.52,2.70],[.65,2.82],[.64,2.92],[.51,2.91],[.46,2.75]]
    .map(([x,y])=>new THREE.Vector2(x,y));
  const vase=group(0,0,0);
  mesh(new THREE.LatheGeometry(profile,70),clay,0,0,0,vase);
  for(const side of [-1,1]){
    const loop=torus(.52,.103,"#9a5b47",side*.88,2.12,0,vase);
    loop.scale.set(.54,1.0,1);
  }
  cylinder(2.14,2.53,.29,"#5c4553",0,-.16,0);
  function pose(t){
    ink.fillStyle="#b87354";
    ink.fillRect(0,0,768,512);
    for(let i=0;i<28;i++){
      ink.fillStyle=i%2?"#c6855b":"#a66651";
      ink.fillRect(0,86+i*12,768,2);
    }
    for(const y of [100,117,284,301]){
      ink.fillStyle="#e6ab72"; ink.fillRect(0,y,768,4);
    }
    for(let i=0;i<9;i++){
      const x=i*86+t*8,y=192+Math.sin(t*2.1+i)*11;
      ink.fillStyle="#66423e";
      ink.beginPath();
      ink.moveTo(x-30,y+8); ink.quadraticCurveTo(x-7,y-18,x+1,y);
      ink.quadraticCurveTo(x+19,y-24,x+31,y-17); ink.lineTo(x+13,y-4);
      ink.lineTo(x+23,y+2); ink.lineTo(x+8,y+6); ink.quadraticCurveTo(x-8,y+18,x-30,y+8);
      ink.fill();
    }
    painted.needsUpdate=true;
    vase.rotation.y=.16+t*.45;
    view(3.35,2.85,7.9,0,1.42,0);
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
