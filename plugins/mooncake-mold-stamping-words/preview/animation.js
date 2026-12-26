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
  scene.background = new THREE.Color("#855e62");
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

  const timber=document.createElement("canvas");timber.width=400;timber.height=260;
  const ink=timber.getContext("2d");ink.fillStyle="#a07965";ink.fillRect(0,0,400,260);
  for(let i=0;i<380;i++){
    ink.strokeStyle=i%4?"#946d60":"#b58b70";ink.beginPath();
    ink.moveTo(i,0);ink.bezierCurveTo(i+6,99,i-8,174,i+6,260);ink.stroke();
  }
  const texture=new THREE.CanvasTexture(timber);texture.colorSpace=THREE.SRGBColorSpace;
  box(15,.20,8,new THREE.MeshLambertMaterial({map:texture}),0,-.15,0);
  cylinder(1.77,1.77,.19,"#91695a",0,.09,0);
  const cakeCanvas = document.createElement("canvas");
  cakeCanvas.width = 512;
  cakeCanvas.height = 512;
  const cctx = cakeCanvas.getContext("2d");
  const cg = cctx.createRadialGradient(256, 256, 20, 256, 256, 250);
  cg.addColorStop(0, "#ffd58e");
  cg.addColorStop(0.65, "#eab060");
  cg.addColorStop(1, "#c97a2e");
  cctx.fillStyle = cg;
  cctx.fillRect(0, 0, 512, 512);
  cctx.strokeStyle = "#ffe2a8";
  cctx.lineWidth = 8;
  cctx.beginPath();
  cctx.arc(256, 256, 206, 0, Math.PI * 2);
  cctx.stroke();
  cctx.fillStyle = "#5a2408";
  cctx.font = "900 104px Georgia, serif";
  cctx.textAlign = "center";
  cctx.textBaseline = "middle";
  cctx.fillText("TÀI", 260, 206);
  cctx.fillText("LỘC", 260, 316);
  cctx.fillStyle = "#ffe6b3";
  cctx.fillText("TÀI", 256, 202);
  cctx.fillText("LỘC", 256, 312);
  const cakeTex = new THREE.CanvasTexture(cakeCanvas);
  cakeTex.colorSpace = THREE.SRGBColorSpace;
  const cakeTopMat = new THREE.MeshLambertMaterial({ map: cakeTex });

  cylinder(1.26,1.17,.37,[matte("#b4672a"), cakeTopMat, matte("#6b300c")],0,.33,0,scene,64);
  for(let i=0;i<36;i++)cylinder(.065,.065,.29,"#d19a71",1.16*Math.cos(i*.1745),.29,1.16*Math.sin(i*.1745),scene,14);
  const mold=group(0,.52,0);
  cylinder(1.31,1.25,.43,"#98664d",0,.23,0,mold);
  cylinder(.21,.30,1.2,"#986950",0,.93,0,mold);
  const flour=Array.from({length:75},(_,i)=>ball(.02+random(i)*.024,"#f5ebdc"));
  function pose(t){
    const lift=ease(t,1.10,4.80);
    mold.position.set(1.21*lift,.52+2.3*lift,0);
    mold.rotation.z=-.41*lift;
    flour.forEach((grain,i)=>{
      const p=(t*.55+random(i))%1;
      grain.visible=t>1.4;
      grain.position.set((random(i+16)-.5)*3.1-p*.7,2.3*(1-p),(random(i+84)-.5)*2.98);
    });
    view(3.45,4.64,8.17,.4,.81,0);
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
