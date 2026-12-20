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
  scene.background = new THREE.Color("#172137");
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

  scene.fog=new THREE.Fog("#19233f",17,43);
  box(23,.24,20,"#31324a",0,-.22,0);
  const windows=new THREE.MeshBasicMaterial({color:"#f3bf77"});
  for(let row=0;row<9;row++)for(let col=0;col<11;col++){
    const x=(col-5)*1.81,z=(row-4)*1.81;
    if(Math.abs(x)<.8 && Math.abs(z)<.8)continue;
    const h=.65+random(row*11+col)*3.25;
    const width=1.09+random(row*11+col+90)*.32;
    box(width,h,1.24,["#48516b","#605775","#4d5671"][row%3],x,h/2,z);
    for(let y=.30;y<h-.12;y+=.33)for(const dx of [-.32,0,.32]){
      if(random(y+row*501+col*32+dx)> .36)box(.14,.13,.022,windows,x+dx,y,z+.63);
    }
  }
  box(1.68,4.51,1.6,"#be7966",0,2.25,0);
  for(let y=.36;y<4.31;y+=.38)for(const x of [-.48,0,.48])box(.19,.15,.021,windows,x,y,.817);
  const orange=new THREE.MeshBasicMaterial({color:"#f5a569"});
  const pin=group(0,5.28,0);
  const pinHead=torus(.34,.065,orange,0,.10,0,pin);
  cylinder(0,.13,.30,orange,0,-.28,.0,pin,12).rotation.z=Math.PI;
  const roads=[
    [[0,.9],[0,2.5],[4.6,2.5],[4.6,7.9]],
    [[-.81,0],[-3.6,0],[-3.6,-4.50],[-7.2,-4.5]],
    [[.81,0],[2.68,0],[2.68,-3.63],[7.24,-3.63]]
  ].map(poly=>poly.slice(1).map(([x,z],i)=>{
    const [x0,z0]=poly[i], dx=x-x0,dz=z-z0;
    const dash=box(Math.hypot(dx,dz),.031,.084,orange,x0,.042,z0);
    dash.rotation.y=-Math.atan2(dz,dx);
    return {dash,x0,z0,dx,dz};
  }));
  function pose(t){
    const pass=ease(t,.0,5.7);
    view(mix(-13.5,-5.0,pass),mix(12,7.1,pass),mix(13,10.9,pass),0,1.68,0);
    pin.position.y=5.26+.14*Math.sin(t*2.5);
    pinHead.quaternion.copy(camera.quaternion);
    roads.forEach((road,lane)=>road.forEach(({dash,x0,z0,dx,dz},i)=>{
      const p=ease(t,1.7+lane*.43+i*.56,2.32+lane*.43+i*.56);
      dash.scale.x=Math.max(.001,p);
      dash.position.set(x0+dx*p/2,.045,z0+dz*p/2);
    }));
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
