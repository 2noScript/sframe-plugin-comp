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

function createScene(root, { ticksPerSecond }) {
  const canvas = root.querySelector("[data-stage]");
  if (!canvas) throw new Error("Missing Three.js Comp canvas");
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: false, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#303e53");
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

  const brass=new THREE.MeshPhongMaterial({color:"#c28f61",shininess:74,specular:"#fff4bd"});
  const steel=new THREE.MeshPhongMaterial({color:"#a0aeb2",shininess:108,specular:"#fef6db"});
  box(13,.13,8,"#516270",0,-.28,0);
  cylinder(2.07,2.15,.19,"#333a4d",0,-.16,0);
  const shell=cylinder(1.44,1.51,.29,steel,0,.25,0);
  const rings=group(0,.49,0);
  torus(1.31,.08,brass,0,0,0,rings).rotation.x=Math.PI/2;
  const dial=group(0,.69,0);
  cylinder(1.25,1.26,.14,"#484b67",0,0,0,dial);
  for(let i=0;i<60;i++){
    const a=i*Math.PI/30, r=1.13;
    box(i%5?.025:.065,.021,.095,brass,Math.cos(a)*r,.081,Math.sin(a)*r,dial).rotation.y=-a;
  }
  const long=box(.075,.032,.84,"#e8bc86",0,.112,.39,dial);
  const short=box(.095,.04,.48,"#c4bfbc",0,.15,.19,dial);
  const gearbox=group(0,.39,0);
  for(let i=0;i<4;i++){
    const x=.53*Math.cos(i*1.57),z=.53*Math.sin(i*1.57);
    cylinder(.38,.38,.10,brass,x,.08,z,gearbox);
    for(let tooth=0;tooth<18;tooth++){
      const a=tooth*Math.PI/9;
      box(.115,.102,.102,steel,x+.41*Math.cos(a),.08,z+.41*Math.sin(a),gearbox).rotation.y=-a;
    }
  }
  function pose(t){
    const reveal=ease(t,.35,4.72);
    dial.position.set(-.58*reveal,.60+2.32*reveal,.23);
    gearbox.position.set(.68*reveal,.5+1.20*reveal,.15);
    rings.position.set(.77*reveal,.52+1.71*reveal,-.09);
    gearbox.rotation.y=-t*.71;
    long.rotation.y=t*.43;
    short.rotation.y=t*.15;
    shell.rotation.y=t*.14;
    view(4.13-1.0*reveal,4.75,8.95,0,1.13,0);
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

export default SFrame.defineClip({
  type: "comp",
  mount: createScene,
  renderFrame({ state, ...frame }) { return state.renderFrame(frame); },
  dispose({ state }) { return state.dispose(); },
});
