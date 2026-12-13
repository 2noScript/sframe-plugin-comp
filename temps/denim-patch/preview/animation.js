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
  scene.background = new THREE.Color("#687f9a");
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

  const twill=document.createElement("canvas");twill.width=380;twill.height=300;
  const ink=twill.getContext("2d");ink.fillStyle="#53748d";ink.fillRect(0,0,380,300);
  ink.lineWidth=1.0;
  for(let i=-80;i<220;i++){
    ink.strokeStyle=i%3?"#628298":"#7b91a0";ink.beginPath();ink.moveTo(i*3,300);ink.lineTo(i*3+174,0);ink.stroke();
  }
  const texture=new THREE.CanvasTexture(twill);texture.colorSpace=THREE.SRGBColorSpace;
  const fabric=new THREE.MeshLambertMaterial({map:texture});
  box(15,.18,9,fabric,0,-.13,0);
  box(5.1,.06,3.26,fabric,0,-.009,.25);
  for(let i=0;i<24;i++){
    box(.09,.02,.033,"#d8a474",-2.13+i*.19,.036,-1.19);
    box(.09,.02,.033,"#c48d72",-2.02+i*.18,.046,1.74);
  }
  for(const x of [-2.32,2.32])cylinder(.10,.10,.06,"#d3a275",x,.062,-1.20);
  const patch=group(0,.092,.19);
  cylinder(1.05,1.05,.123,"#c6a17f",0,0,0,patch,44);
  torus(1.01,.027,"#e6bc87",0,.078,0,patch).rotation.x=-Math.PI/2;
  mesh(new THREE.ConeGeometry(.54,.68,3),matte("#78958e"),0,.102,0,patch).rotation.x=-Math.PI/2;
  const needle=cylinder(.015,.027,.67,"#d2c5be",0,.54,0);
  function pose(t){
    const p=ease(t,.35,4.55),lift=ease(t,3.94,5.85);
    needle.position.set(Math.cos(p*Math.PI*2)*1.09,.28+.26*Math.abs(Math.sin(t*8.8)),.19+Math.sin(p*Math.PI*2)*1.09);
    needle.rotation.z=-.88;
    patch.position.y=.09+lift*.52;
    patch.rotation.x=lift*.22;
    view(2.5-1.20*lift,6.18,6.9,0,.04,.23);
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
