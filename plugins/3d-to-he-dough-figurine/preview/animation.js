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
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#b78fa5");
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

  const colorCard=document.createElement("canvas");colorCard.width=320;colorCard.height=192;
  const paint=colorCard.getContext("2d");
  paint.fillStyle="#d78b75";paint.fillRect(0,0,320,192);
  paint.fillStyle="#edb68a";paint.beginPath();paint.ellipse(210,84,106,77,0,0,Math.PI*2);paint.fill();
  for(let i=0;i<55;i++){
    paint.fillStyle=i%3?"#e5a27e":"#ce7c80";paint.beginPath();paint.arc(random(i)*320,random(80+i)*192,1.8+random(i+91)*3.3,0,Math.PI*2);paint.fill();
  }
  const artwork=new THREE.CanvasTexture(colorCard);artwork.colorSpace=THREE.SRGBColorSpace;
  const glaze=new THREE.MeshPhongMaterial({map:artwork,shininess:64,specular:"#f8d5b8"});
  box(14,.17,8,"#b992a5",0,-.13,0);
  cylinder(.65,.81,.19,"#d0a99e",0,.07,0);
  cylinder(.041,.06,3.04,"#c99c74",0,1.55,0);
  const fish=group(0,2.14,0);
  ball(.85,glaze,-.15,0,0,fish).scale.set(1.25,.81,.59);
  ball(.096,"#6d5572",-.50,.18,.451,fish);
  const fins=Array.from({length:5},(_,i)=>{
    const tint=["#c88aa0","#d89f8c","#829ac2","#e1b484","#aa8da7"][i];
    const fin=ball(.42,tint,.95,.12,0,fish);
    fin.scale.set(1.52,.38,.53);
    return fin;
  });
  const confetti=Array.from({length:36},(_,i)=>mesh(new THREE.OctahedronGeometry(.037),matte(["#d69c99","#f7d0a1","#a9b8c4"][i%3])));
  function pose(t){
    const build=ease(t,.38,4.73);
    fish.scale.setScalar(.10+.9*build);
    fish.rotation.y=.24+t*.45;
    fins.forEach((fin,i)=>{
      const fan=ease(t,1.4+i*.30,3.73+i*.38);
      fin.position.y=(i-2)*.317*fan;
      fin.rotation.z=(i-2)*.42*fan;
    });
    confetti.forEach((flake,i)=>{
      const p=(t*.59+random(i))%1;
      flake.visible=t>3.69;
      flake.position.set((random(i+37)-.5)*5,p*3.94,(random(i+71)-.5)*4.1);
    });
    view(3.51,3.32,9.67,0,1.72,0);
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
