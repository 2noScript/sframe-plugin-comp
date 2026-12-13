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
  scene.background = new THREE.Color("#675a70");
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

  const clay=shader(`void main(){
    vec2 uv=vSurface-vec2(.5,.5);
    float curl=.5+.5*sin(atan(uv.y,uv.x)*5.+length(uv)*118.);
    float side=.32+.68*max(0.,dot(normalize(vDirection),normalize(vec3(-.51,.5,.7))));
    gl_FragColor=vec4(mix(tint,accent,curl*.26)*side,1.);
    #include <colorspace_fragment>
  }`,"#b06575","#f2a090");
  box(15,.22,7,"#759073",0,-.14,0);
  const house=group(2.64,0,-.72);
  cylinder(.59,.67,1.29,"#b89381",0,.63,0,house);
  ball(.89,"#a96172",0,1.33,0,house).scale.y=.36;
  box(.32,.62,.14,"#765975",0,.30,.59,house);
  for(let i=0;i<85;i++){
    const x=(random(i)*2-1)*7.1,z=(random(i+100)*2-1)*3.2;
    cylinder(.015,.095,.19+random(i+220)*.39,i%2?"#71827d":"#a19f77",x,.12,z,scene,5).rotation.z=.28*Math.sin(i);
  }
  const snail=group(-3.2,.51,.19);
  ball(.67,clay,-.29,.26,0,snail).scale.z=.7;
  ball(.54,"#d19b83",.21,-.23,.07,snail).scale.set(1.45,.39,.65);
  ball(.33,"#d99c83",.76,.0,.04,snail);
  ball(.31,"#5f7b9e",.77,.23,.04,snail).scale.y=.38;
  for(const x of [-.09,.13]) ball(.055,"#433e58",.78+x,.07,.327,snail);
  box(.27,.33,.21,"#9a655b",-.15,-.03,.48,snail);
  const mail=box(.49,.30,.032,"#f0d3b0",1.38,.26,.52);
  function pose(t){
    const stopMotion=Math.floor(t*12)/12;
    const travel=ease(stopMotion,.25,4.95);
    snail.position.x=mix(-3.2,1.41,travel);
    snail.rotation.z=.075*Math.sin(stopMotion*10);
    mail.position.x=snail.position.x+.78;
    mail.visible=t>=3.36;
    view(2.6-1.1*travel,2.69,9.6,.1,.74,0);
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
