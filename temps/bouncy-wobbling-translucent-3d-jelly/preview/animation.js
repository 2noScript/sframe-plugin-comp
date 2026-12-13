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
  scene.background = new THREE.Color("#a56fa7");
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

  const gel=shader(`void main(){
    vec3 normal=normalize(vDirection);
    float fresnel=pow(1.-abs(normal.z),2.);
    float gleam=pow(max(0.,dot(normal,normalize(vec3(-.45,.56,.72)))),18.);
    gl_FragColor=vec4(mix(tint,accent,fresnel*.74+gleam*.22),.48+.35*fresnel+.13*gleam);
    #include <colorspace_fragment>
  }`,"#be6ba8","#f9d9e4",{transparent:true});
  const floor=shader(`void main(){
    vec2 p=(vSurface-.5)*vec2(1.,.78);
    float glow=exp(-length(p)*4.);
    gl_FragColor=vec4(mix(tint,accent,glow*.77),1.);
    #include <colorspace_fragment>
  }`,"#79548c","#d4a0bf");
  box(15,.19,9,floor,0,-.12,0);
  const cube=box(1.7,1.59,1.64,gel,-1.76,.80,.35);
  const bear=group(1.74,.78,-.45);
  ball(.49,gel,0,0,0,bear).scale.y=1.28;
  ball(.43,gel,0,.67,0,bear);
  for(const offset of [-.32,.32]){
    ball(.205,gel,offset,.97,0,bear);
    ball(.095,"#785275",offset*.6,.67,.385,bear);
    ball(.18,gel,offset*1.1,-.43,.20,bear);
  }
  const peach=torus(.74,.27,"#e8a083",0,1.01,.68);
  function pose(t){
    const jump=Math.abs(Math.sin(t*3.20));
    cube.position.y=.83+jump*.31;
    cube.scale.y=.9+jump*.16;
    bear.position.y=.83+Math.abs(Math.sin(t*3.20+1.2))*.40;
    bear.rotation.z=Math.sin(t*3.2)*.15;
    const enter=ease(t,.43,4.58);
    peach.position.set(mix(-5.1,2.13,enter),1.02+Math.abs(Math.sin(t*4.6))*enter*(1-enter)*1.49,1.35);
    peach.rotation.z=-enter*7.8;
    peach.rotation.y=.23;
    view(4.1,3.15,10.4,.0,.8,0);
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
