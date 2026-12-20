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
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(canvas.width, canvas.height, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color("#776b96");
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

  const backing=document.createElement("canvas");backing.width=512;backing.height=512;
  const ink=backing.getContext("2d");ink.fillStyle="#9ca0b7";ink.fillRect(0,0,512,512);
  ink.strokeStyle="#b9acc0";
  for(let offset=0;offset<512;offset+=16){
    ink.beginPath();ink.moveTo(offset,0);ink.lineTo(offset,512);ink.stroke();
    ink.beginPath();ink.moveTo(0,offset);ink.lineTo(512,offset);ink.stroke();
  }
  const printed=new THREE.CanvasTexture(backing);printed.colorSpace=THREE.SRGBColorSpace;
  box(11,.14,7,new THREE.MeshLambertMaterial({map:printed}),0,-.1,0);
  const veil=["#c58da8","#899ed2"].map(color=>new THREE.MeshPhongMaterial({color,transparent:true,opacity:.69,shininess:63}));
  const pockets=[];
  for(let j=-4;j<=4;j++)for(let i=-7;i<=7;i++){
    const x=i*.66,z=j*.68,pocket=ball(.29,veil[(i+8+j+5)%2],x,.084,z);
    const molecule=ball(.066,"#f5c2bb",x,.282,z);
    pockets.push({x,z,pocket,molecule,start:.55+Math.hypot(i,j)*.51});
  }
  const score=root.querySelector("[data-beat]");
  function pose(t){
    pockets.forEach(({x,z,pocket,molecule,start})=>{
      const pop=ease(t,start,start+.30);
      pocket.scale.set(1+.1*pop,.86-.79*pop,1+.08*pop);
      molecule.position.x=x+.08*Math.sin(t*4.+start);
      molecule.position.z=z+.08*Math.sin(t*3.+start);
      molecule.visible=pop<.57;
    });
    score.textContent="COMBO × "+Math.floor(ease(t,.50,5.15)*24);
    view(3.8,7.6,7.9,0,.0,0);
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
