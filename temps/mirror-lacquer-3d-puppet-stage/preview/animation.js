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
  scene.background = new THREE.Color("#3b385d");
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

  const water=shader(`void main(){
    vec2 p=vSurface;
    float wave=.5+.5*sin(p.y*142.+sin(p.x*53.-seconds*1.8)*3.+seconds*4.);
    float lamps=pow(max(0.,sin(p.x*43.+sin(p.y*90.+seconds*6.)*.47)),15.);
    float reflection=lamps*wave*exp(-pow((p.y-.48)*3.,2.));
    gl_FragColor=vec4(mix(tint,accent,reflection*.78+wave*.075),1.);
    #include <colorspace_fragment>
  }`,"#3b456c","#e2a37b");
  box(19,.16,11,water,0,-.12,0);
  box(7.2,.32,3.30,"#644255",0,.19,-2.73);
  for(const x of [-3.0,-1.50,0,1.5,3.0]){
    cylinder(.10,.15,2.00,"#ae5965",x,1.25,-1.40);
    ball(.15,new THREE.MeshBasicMaterial({color:"#f2bd77"}),x,2.05,-.97);
  }
  for(let i=0;i<35;i++){
    const x=(i-17)*.207;
    const roofHeight=2.49+.58*Math.pow(1-Math.abs(x/4.4),2)+.21*Math.pow(Math.abs(x/3.6),3);
    box(.231,.12,3.50,i%3?"#a65562":"#c27270",x,roofHeight,-2.57).rotation.z=.05*(i-17)/9;
  }
  const puppet=group(0,.88,.68);
  const lacquer=new THREE.MeshPhongMaterial({color:"#a94a5e",shininess:80,specular:"#edb897"});
  cylinder(.25,.51,.90,lacquer,0,.32,0,puppet);
  ball(.34,"#d9a67f",0,1.00,0,puppet);
  cylinder(.48,.50,.14,"#8e536b",0,1.30,0,puppet);
  const arm=box(.66,.17,.18,lacquer,.52,.6,0,puppet);
  ball(.40,"#e3ba91",4.05,3.56,-7.6);
  function pose(t){
    const travel=ease(t,.3,5.66);
    puppet.position.x=mix(-2.4,2.35,travel);
    puppet.position.y=.63+.22*Math.sin(t*3.5);
    puppet.rotation.y=.18*Math.sin(t*2.4);
    arm.rotation.z=.71*Math.sin(t*4.3);
    view(3.0-1.65*travel,3.6,11.05,0,1.15,-1.4);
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
