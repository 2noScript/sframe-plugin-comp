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
  scene.background = new THREE.Color("#626183");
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

  const pixels=document.createElement("canvas");pixels.width=32;pixels.height=32;
  const brush=pixels.getContext("2d");
  for(let i=0;i<1024;i++){
    brush.fillStyle=["#a48894","#8a7b90","#a38c8e","#886f83"][Math.floor(random(i)*4)];
    brush.fillRect(i%32,Math.floor(i/32),1,1);
  }
  const texture=new THREE.CanvasTexture(pixels);
  texture.magFilter=THREE.NearestFilter;
  texture.colorSpace=THREE.SRGBColorSpace;
  box(16,.18,10,new THREE.MeshLambertMaterial({map:texture}),0,-.15,0);
  mesh(new THREE.IcosahedronGeometry(1.7,1),matte("#dbac83"),4.5,3.20,-8.4);
  box(5.3,.15,.12,"#b29678",0,.70,0);
  for(const x of [-2.44,2.44])box(.09,.65,.10,"#c49b72",x,.34,0);
  const skater=group(-4,0,0);
  box(.43,.57,.27,"#c67f76",0,.82,0,skater);
  box(.36,.33,.28,"#dab18c",0,1.27,0,skater);
  box(.41,.11,.31,"#685f8b",.03,1.47,0,skater);
  for(const x of [-.12,.12])box(.12,.40,.18,"#596783",x,.34,0,skater);
  const deck=box(.94,.078,.27,"#777188",0,.11,0,skater);
  for(const x of [-.29,.29])box(.14,.12,.28,"#534865",x,.04,0,skater);
  const prize=mesh(new THREE.OctahedronGeometry(.43),matte("#c0ce9f"),3.66,1.10,-.75);
  cylinder(.59,.66,.49,"#778d9e",3.66,.25,-.76);
  const cue=root.querySelector("[data-beat]");
  function pose(t){
    const track=ease(t,.14,5.72);
    skater.position.x=mix(-4.5,3.25,track);
    const lift=ease(t,.59,2.18)*(1-ease(t,3.52,4.58));
    skater.position.y=lift*.88;
    deck.rotation.x=lift*Math.PI*2;
    skater.rotation.z=.18*Math.sin(t*2.9);
    prize.rotation.y=t*2.1;
    prize.visible=t>3.88;
    cue.textContent=t<3.62?"ĐIỂM  0000":"ĐIỂM  0480  /  MỞ KHOÁ";
    view(4.2-1.3*track,3.19,10.2,.08,1.14,0);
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
