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
  scene.background = new THREE.Color("#5c4c71");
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

  const grains=document.createElement("canvas");
  grains.width=256; grains.height=192;
  const sand=grains.getContext("2d");
  sand.fillStyle="#b58b8b"; sand.fillRect(0,0,256,192);
  for(let i=0;i<3200;i++){
    sand.fillStyle=["#e4b89d","#bd8f95","#9e718a","#b88a8e"][i%4];
    sand.fillRect(random(i)*256,random(i+3850)*192,1+random(i+6800)*2,.7+random(i+9800)*2);
  }
  const texture=new THREE.CanvasTexture(grains);
  texture.colorSpace=THREE.SRGBColorSpace;
  const colors=["#c77881","#e9b28a","#f3ca93","#7fa5a4","#9d8aac"];
  const board=box(11,.19,7,"#785c70",0,-.16,0);
  const cut=group(0,0,0);
  for(let i=0;i<5;i++){
    const tone=new THREE.MeshLambertMaterial({map:texture,color:colors[i]});
    box(2.25,.36,2.0,tone,-.92,.19+i*.36,0);
    box(.69,.36,2.0,tone,.59,.19+i*.36,0,cut);
  }
  const knife=group(.7,3.09,.19);
  const steel=new THREE.MeshPhongMaterial({color:"#ccd6dc",shininess:90,specular:"#fff"});
  box(.095,.69,2.50,steel,0,0,0,knife);
  box(.22,.24,1.48,"#7a6072",0,.20,-1.84,knife);
  const crumbs=Array.from({length:26},(_,i)=>box(.045,.05,.045,colors[i%5],0,0,0));
  function pose(t){
    const hit=ease(t,.55,2.42), open=ease(t,2.39,4.77);
    knife.position.y=3.10-2.23*hit+.95*open;
    knife.rotation.x=-.29+.24*hit;
    cut.position.x=1.33*open;
    cut.rotation.y=.47*open;
    crumbs.forEach((particle,i)=>{
      const phase=ease(t,1.84+i*.014,4.51);
      particle.position.set(.42+random(i)*1.8*phase,.05+Math.sin(phase*Math.PI)*random(i+22),random(i+55)*2*phase-.85);
      particle.visible=t>1.86;
    });
    board.rotation.y=.02;
    view(3.63,3.2,9.5,.22,.94,0);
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
