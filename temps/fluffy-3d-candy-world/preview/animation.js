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
  scene.background = new THREE.Color("#b68eb7");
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

  const enamel = shader(`void main(){
    float edge = pow(1.-abs(normalize(vDirection).z),2.);
    float moving = .5+.5*sin(vSurface.y*16.-seconds*3.);
    gl_FragColor=vec4(mix(tint,accent,edge*.55+moving*.17),1.);
    #include <colorspace_fragment>
  }`,"#9871a2","#fbd2df");
  box(14,.2,8,"#c18eb8",0,-.16,0);
  box(3,2.47,2.01,enamel,0,1.25,-.55);
  const opening = torus(.82,.12,"#efbfdb",0,1.25,.54);
  ball(.78,"#63496e",0,1.25,.36).scale.z=.24;
  for (let i=0;i<7;i++) ball(.09,i%2 ? "#eec7cd" : "#e4a47c",-.83+i*.28,2.40,.57);
  function fluff(colors) {
    const pile=group(0,.75,1.16);
    for(let index=0;index<95;index++){
      const angle=index*2.39996;
      const y=.80*(2*random(index)-1);
      const radius=Math.sqrt(.66-y*y);
      ball(.12+random(index+140)*.10,colors[index%3],radius*Math.cos(angle),y,radius*Math.sin(angle),pile);
    }
    for (const x of [-.22,.23]) ball(.08,"#624763",x,.11,.80,pile);
    return pile;
  }
  const dusty=fluff(["#97737c","#b7888f","#a47f96"]);
  const clean=fluff(["#efcfde","#f9e7df","#fff1e1"]);
  const foam=Array.from({length:24},(_,i)=>ball(.075+random(i+4)*.11,i%2?"#dde5ec":"#edc9e6"));
  function pose(t){
    dusty.position.x=mix(-4.0,-.12,ease(t,.2,2.8));
    dusty.rotation.z=-2*ease(t,.2,2.8);
    dusty.visible=t<2.80;
    clean.visible=t>=2.67;
    clean.position.x=mix(.12,3.45,ease(t,2.67,5.8));
    clean.position.y=.82+.12*Math.sin(t*7.3);
    opening.scale.setScalar(1+.05*Math.sin(t*6));
    foam.forEach((bubble,i)=>{
      const p=(t*.48+i/24)%1;
      bubble.position.set(Math.sin(i*6.3)*1.55*p,p*2.9,.7+.7*p);
      bubble.visible=t>1.55 && t<4.91;
    });
    view(4.5,3.55,12.5,.2,.9,0);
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
