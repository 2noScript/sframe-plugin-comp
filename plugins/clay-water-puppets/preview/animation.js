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
  scene.background = new THREE.Color("#887790");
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

  const page=document.createElement("canvas");page.width=512;page.height=512;
  const ink=page.getContext("2d"),texture=new THREE.CanvasTexture(page);
  texture.colorSpace=THREE.SRGBColorSpace;
  box(15,.16,9,new THREE.MeshLambertMaterial({map:texture}),0,-.17,0);
  box(7.25,.50,2.80,"#83636c",0,.17,-2.55);
  for(const x of [-3.1,-1.55,0,1.55,3.1]){
    cylinder(.12,.14,1.90,"#ac6a65",x,1.37,-1.40);
    ball(.105,"#f0b980",x,2.02,-1.32);
  }
  for(let i=0;i<29;i++){
    const x=(i-14)*.245;
    box(.27,.12,3.2,"#ac6964",x,2.40+.53*(1-Math.abs(x/4.5))**2,-2.64).rotation.z=i*.009;
  }
  for(let i=0;i<12;i++){
    const x=(random(i)-.5)*9,z=(random(i+33)-.5)*5.0;
    ball(.22,"#7b9a7e",x,.002,z).scale.y=.10;
    if(i%3===0)ball(.125,"#d99aa4",x,.11,z).scale.y=1.3;
  }
  const marionette=group(0,-.6,.73);
  cylinder(.22,.48,.91,"#b75f6f",0,.21,0,marionette);
  cylinder(.39,.415,.10,"#e1af77",0,-.04,0,marionette);
  ball(.34,"#dcb080",0,.84,0,marionette);
  ball(.36,"#9a6171",0,1.04,0,marionette).scale.y=.36;
  for(const x of [-.095,.095])ball(.039,"#6d5363",x,.88,.314,marionette);
  const drops=Array.from({length:19},(_,i)=>ball(.038+random(i)*.04,"#a5cab0",0,-1,0));
  function pose(t){
    const leap=ease(t,.8,3.0);
    marionette.position.y=-1.27+2.03*leap+.14*Math.sin(t*4)*leap;
    marionette.rotation.z=.22*Math.sin(t*2.6)*leap;
    ink.fillStyle="#659a92";ink.fillRect(0,0,512,512);
    for(let row=0;row<19;row++){
      ink.strokeStyle=row%2?"#8cb5a1":"#639095";
      ink.beginPath();ink.ellipse(250,255,14+row*12,3+row*4+Math.sin(t*4+row)*1.4,0,0,Math.PI*2);ink.stroke();
    }
    texture.needsUpdate=true;
    drops.forEach((drop,i)=>{
      const p=ease(t,1.36+i*.022,3.58+i*.02);
      drop.position.set(Math.cos(i*2.39)*p*2.1,Math.sin(p*Math.PI)*1.71,.27+Math.sin(i*2.39)*p*1.3);
      drop.visible=p>0 && p<.97;
    });
    view(3.15,3.48,10.38,0,1.22,-.79);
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
