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
  scene.background = new THREE.Color("#a28781");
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

  const frames=document.createElement("canvas");frames.width=768;frames.height=170;
  const paint=frames.getContext("2d");
  paint.fillStyle="#e6c69c";paint.fillRect(0,0,768,170);
  for(let i=0;i<12;i++){
    const x=32+i*64;
    paint.strokeStyle="#ac7d6c";paint.strokeRect(i*64+2,4,61,161);
    paint.fillStyle="#705269";paint.beginPath();paint.arc(x,55,12,0,Math.PI*2);paint.fill();
    paint.strokeStyle="#705269";paint.lineWidth=5;paint.beginPath();paint.moveTo(x,67);paint.lineTo(x,107);
    paint.lineTo(x+22*Math.sin(i),137);paint.moveTo(x,107);paint.lineTo(x-23*Math.sin(i),136);paint.stroke();
  }
  const texture=new THREE.CanvasTexture(frames);texture.colorSpace=THREE.SRGBColorSpace;
  box(15,.22,9,"#be9b81",0,-.15,0);
  const drum=group(0,0,0);
  cylinder(1.70,1.70,.19,"#a17c64",0,.17,0,drum);
  mesh(new THREE.CylinderGeometry(1.43,1.43,1.38,64,1,true),new THREE.MeshLambertMaterial({map:texture,side:THREE.DoubleSide}),0,1.05,0,drum);
  for(let i=0;i<28;i++){
    const angle=i*Math.PI*2/28;
    const stave=box(.14,1.67,.115,i%2?"#b59169":"#c7a37c",1.59*Math.cos(angle),1.15,1.59*Math.sin(angle),drum);
    stave.rotation.y=-angle+Math.PI/2;
  }
  const crown=torus(1.59,.083,"#d8af7d",0,2,0,drum);crown.rotation.x=Math.PI/2;
  const scan=torus(1.69,.025,new THREE.MeshBasicMaterial({color:"#c8ec9a"}),0,.29,0);scan.rotation.x=Math.PI/2;
  function pose(t){
    const stop=ease(t,3.20,5.59);
    drum.rotation.y=t*3.3-stop*t*1.47;
    scan.position.y=.27+1.68*ease(t,.53,4.93);
    view(4.15,4.4-.63*stop,9.11,0,1.20,0);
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
