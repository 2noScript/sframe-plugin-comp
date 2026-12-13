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
  scene.background = new THREE.Color("#574e71");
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

  const streetCanvas=document.createElement("canvas"); streetCanvas.width=512;streetCanvas.height=384;
  const brush=streetCanvas.getContext("2d");
  brush.fillStyle="#6f6177";brush.fillRect(0,0,512,384);
  for(let i=0;i<980;i++){
    brush.fillStyle=i%4?"#786c7c":"#b18780";
    brush.fillRect(random(i)*512,random(i+72)*384,random(i+99)*35+1,1.3);
  }
  const painted=new THREE.CanvasTexture(streetCanvas);painted.colorSpace=THREE.SRGBColorSpace;
  box(18,.24,13,new THREE.MeshLambertMaterial({map:painted}),0,-.16,-.53);
  box(4.75,3.05,3.36,"#735a6e",0,1.52,-1.1);
  box(5,.48,3.58,"#b87a68",0,3.14,-1.2);
  box(3.95,1.56,.15,"#d99e73",0,1.23,.63);
  for(const x of [-1.69,-.59,.53,1.69])box(.075,1.72,.10,"#795d65",x,1.21,.71);
  for(let i=0;i<11;i++){
    const x=(i-5)*1.6, h=1.6+random(i)*3.52;
    box(1.27,h,1.52,["#7c6680","#635e79","#8c727d"][i%3],x,h*.5,-4.4);
    for(let y=.78;y<h-.2;y+=.69)box(.30,.32,.041,"#dbac83",x,y,-3.63);
  }
  const line=Array.from({length:14},(_,i)=>{
    const x=i<8?-1.74+.64*i:3.17,z=i<8?1.72:1.7-.55*(i-7);
    const body=group(x,0,z);
    box(.34,.68,.23,["#bd766e","#9a969f","#7e9a99"][i%3],0,.46,0,body);
    ball(.155,"#d0aa8b",0,.93,0,body);
    return body;
  });
  function pose(t){
    const lift=ease(t,1.48,5.84);
    line.forEach((person,i)=>person.rotation.z=.06*Math.sin(i+t*4.1));
    view(2.6+4.9*lift,3.11+5.8*lift,8.5+1.6*lift,0,1.62,-.7);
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
