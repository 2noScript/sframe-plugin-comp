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
  scene.background = new THREE.Color("#826461");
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

  const artwork=document.createElement("canvas");artwork.width=460;artwork.height=330;
  const paint=artwork.getContext("2d");
  paint.fillStyle="#e2ba8e";paint.fillRect(0,0,460,330);
  paint.strokeStyle="#a57c70";paint.lineWidth=3;
  paint.strokeRect(9,9,442,312);paint.strokeRect(17,17,426,296);
  paint.fillStyle="#b58673";
  for(let i=0;i<1050;i++)paint.fillRect(random(i)*460,random(i+62)*330,.5+random(i+112),.54);
  const paper=new THREE.CanvasTexture(artwork);paper.colorSpace=THREE.SRGBColorSpace;
  const material=new THREE.MeshLambertMaterial({map:paper});
  box(13,.22,9,"#9b7869",0,-.17,0);
  for(const x of [-1.9,1.9]){
    box(3.78,.27,4.25,"#9e6e64",x,.09,.0);
    box(3.74,.085,4.15,material,x,.266,0);
  }
  const home=group(.28,.30,-.12);
  box(2.03,1.40,.17,"#bd8574",0,.70,0,home);
  mesh(new THREE.ConeGeometry(1.41,.86,4),matte("#96677b"),0,1.75,-.02,home).rotation.y=Math.PI/4;
  box(.43,.62,.09,"#846477",0,.31,.12,home);
  for(const x of [-.62,.62])box(.37,.42,.08,"#f0c393",x,.96,.13,home);
  const trees=[-1.77,1.88].map((x,i)=>{
    const tree=group(x,.30,.40-i*.44);
    box(.08,1.18,.07,"#936f60",0,.59,0,tree);
    for(let j=0;j<3;j++)mesh(new THREE.ConeGeometry(.52-j*.08,.75,4),matte("#78917c"),0,.42+j*.34,0,tree);
    return tree;
  });
  function pose(t){
    home.rotation.x=-Math.PI*.46*(1-ease(t,.65,3.2));
    trees.forEach((tree,i)=>tree.rotation.x=-Math.PI*.47*(1-ease(t,1.28+i*.30,4.1+i*.41)));
    view(5.7-2*ease(t,0,5.9),5.26,8.8,0,.86,0);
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
