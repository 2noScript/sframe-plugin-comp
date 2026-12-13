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
  scene.background = new THREE.Color("#3f2229");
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

  const marble=shader(`void main(){
    vec2 p=vSurface*vec2(18.,9.);
    float veins=pow(.5+.5*sin(p.x+1.5*sin(p.y*3.)+2.8*sin(p.x*.35+p.y)),17.);
    gl_FragColor=vec4(mix(tint,accent,veins*.76+.14*abs(vDirection.z)),1.);
    #include <colorspace_fragment>
  }`,"#681a27","#df8a63");
  box(7.1,.16,29,marble,0,-.14,-8);
  for(let i=0;i<10;i++){
    const z=3.2-i*2.56;
    for(const side of [-1,1]){
      box(.46,3.4,.44,marble,side*2.92,1.49,z);
      box(.09,3.34,.12,"#d7a15f",side*2.63,1.5,z+.15);
      box(.60,.19,.58,"#94565a",side*2.92,.08,z);
      ball(.158,new THREE.MeshBasicMaterial({color:"#ffe0a0"}),side*2.73,2.22,z+.06);
    }
    torus(2.89,.085,"#e0a861",0,3.13,z,scene,Math.PI);
    torus(2.78,.043,"#9b6460",0,3.14,z+.13,scene,Math.PI);
  }
  box(5.8,6.6,.14,"#7a3942",0,2.9,-21.0);
  box(1.55,2.89,.13,new THREE.MeshBasicMaterial({color:"#ffc781"}),0,1.52,-20.86);
  const pedestal=cylinder(.89,.99,.55,"#9a6855",0,.27,1.52);
  const glass=group(0,.58,1.52);
  cylinder(.31,.31,.050,"#d9a66d",0,.026,0,glass);
  cylinder(.04,.042,.44,"#e7ad6f",0,.25,0,glass);
  cylinder(.48,.15,.27,"#d4a66e",0,.55,0,glass);
  torus(.47,.025,"#ffe2aa",0,.68,0,glass).rotation.x=Math.PI/2;
  const stream=cylinder(.025,.028,1.25,"#efab63",0,1.77,1.52);
  function pose(t){
    const fly=ease(t,1.4,5.7);
    view(0,mix(2.2,2.5,fly),mix(8.5,-6.4,fly),0,2.55,-22);
    stream.scale.y=1-.88*ease(t,1.1,1.75);
    pedestal.rotation.y=t*.07;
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
