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
  scene.background = new THREE.Color("#4c4967");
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

  const wet=document.createElement("canvas");wet.width=600;wet.height=320;
  const ink=wet.getContext("2d");const texture=new THREE.CanvasTexture(wet);texture.colorSpace=THREE.SRGBColorSpace;
  box(18,.26,12,new THREE.MeshLambertMaterial({map:texture}),0,-.18,0);
  for(let i=0;i<8;i++){
    const h=1.9+random(i)*2.8,x=(i-3.5)*1.66;
    box(1.48,h,1.80,["#54536c","#575973","#6a5365"][i%3],x,h/2,-3.08);
  }
  box(4.71,2.48,2.7,"#925d5f",.18,1.25,-.89);
  box(4.98,.48,3.13,"#ad6f62",.18,2.48,-.75).rotation.z=.035;
  box(3.93,1.42,.073,"#dc9c62",.18,1.13,.51);
  for(const x of [-1.69,-.77,.18,1.08,2.08])box(.077,1.43,.071,"#7c5e61",x,1.14,.57);
  const umbrella=group(2.7,0,1.37);
  cylinder(.17,.75,.34,"#a6536d",0,1.98,0,umbrella);
  cylinder(.032,.036,1.5,"#93737e",0,1.15,0,umbrella);
  box(.44,.80,.25,"#69778d",0,.75,0,umbrella);
  ball(.205,"#d7ac88",0,1.33,0,umbrella);
  function pose(t){
    ink.fillStyle="#514d68";ink.fillRect(0,0,600,320);
    for(let i=0;i<110;i++){
      const x=random(i*2)*600,y=(random(i+7)*320+t*58)%320;
      ink.fillStyle=i%3?"#687685":"#aa8475";ink.fillRect(x,y,6+random(i+12)*57,2);
    }
    texture.needsUpdate=true;
    umbrella.position.x=3.0-.79*ease(t,.1,5.85);
    view(4.8-2.14*ease(t,0,5.92),3.48,10.31-2.11*ease(t,0,5.92),.33,1.33,0);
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
