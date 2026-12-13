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
  scene.background = new THREE.Color("#c5a3b8");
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

  box(13,.19,8,"#ba91af",0,-.11,0);
  box(13,5,.16,"#dbadc3",0,2.38,-3.78);
  box(.16,4.9,8,"#c9a2b9",-6.5,2.42,0);
  const glossy=new THREE.MeshPhongMaterial({color:"#8fb788",shininess:82,specular:"#f3e9ce"});
  const dinosaur=group(-.95,1.42,.0);
  function balloon(size,x,y,z,rotate=0,material=glossy){
    const part=ball(1,material,x,y,z,dinosaur);
    part.scale.set(...size);part.rotation.z=rotate;return part;
  }
  balloon([.77,.55,.48],0,-.19,0);
  balloon([.68,.30,.27],-.84,-.13,0,.13);
  balloon([.37,.59,.34],.46,.35,0,-.38);
  balloon([.64,.51,.41],.69,.82,0);
  balloon([.55,.26,.37],.83,.57,0);
  balloon([.185,.29,.13],.60,.13,.38,-.58);
  for(const direction of [-1,1])balloon([.20,.51,.20],direction*.39,-.89,.17,direction*.24);
  balloon([.13,.16,.083],.78,.96,.39,0,matte("#594c68"));
  balloon([.049,.060,.037],.752,1.00,.462,0,matte("#fcdfc7"));
  for(const x of [2.08,3.44])box(.13,.80,.12,"#a98b9f",x,.40,-.22);
  box(1.71,.14,1.29,"#caa4a9",2.78,.79,0);
  for(let i=0;i<3;i++)ball(.29,["#e7aa9c","#d9a2be","#9ba9ca"][i],2.23+i*.55,1.18+i*.27,0).scale.y=1.37+i*.4;
  function pose(t){
    const reach=ease(t,.25,3.46)*(1-ease(t,4.05,5.23));
    dinosaur.position.set(-.95+reach*.76,1.42+.22*Math.sin(t*3.4),.05);
    dinosaur.rotation.z=-.27*reach;
    view(1.51,2.95,9.6,.39,1.25,0);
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
