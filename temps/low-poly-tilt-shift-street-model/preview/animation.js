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
  scene.background = new THREE.Color("#aeb7bc");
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

  const ground=shader(`void main(){
    float lane=exp(-pow((vSurface.y-.50)*5.,2.));
    float cells=.5+.5*sin(vSurface.x*145.)*sin(vSurface.y*95.);
    gl_FragColor=vec4(mix(tint,accent,(1.-lane)*.78+cells*.06),1.);
    #include <colorspace_fragment>
  }`,"#7caa86","#bdadab");
  box(17,.25,11,ground,0,-.16,0);
  const road=cylinder(3.25,3.25,.06,"#677581",0,0,.65);
  road.scale.z=.76;
  const island=cylinder(2.38,2.38,.07,"#a2ad73",0,.035,.65);
  island.scale.z=.76;
  for(let i=0;i<17;i++){
    const angle=i*Math.PI*2/17;
    const x=5.6*Math.cos(angle), z=.13+4.26*Math.sin(angle);
    const h=.45+random(i)*2.22;
    box(.87,h,.66,["#c47c6d","#e3ac81","#8a9ea8","#9fac86"][i%4],x,h/2,z);
    box(.99,.15,.77,"#725f78",x,h+.08,z);
    for(let level=.36;level<h-.1;level+=.35){
      box(.43,.16,.04,"#f0bd82",x,level,z+.345);
    }
  }
  const cars=Array.from({length:4},(_,i)=>{
    const car=group(0,0,0);
    box(.61,.23,.30,["#faac75","#e4d19d","#784b72","#91b9ba"][i],0,.16,0,car);
    box(.33,.13,.24,"#e9c1a4",-.02,.30,0,car);
    return car;
  });
  function pose(t){
    cars.forEach((c,i)=>{
      const angle=t*(.87+i*.04)+i*1.49;
      c.position.set(2.83*Math.cos(angle),.01,.65+2.17*Math.sin(angle));
      c.rotation.y=-(angle+Math.PI/2);
    });
    const track=ease(t,.2,5.9);
    view(5.65-2.08*track,7.95-1.57*track,10.5,0,.49,.26);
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
