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
  scene.background = new THREE.Color("#697c8e");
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

  function glaze(wave) {
    const page=document.createElement("canvas"), brush=page.getContext("2d");
    page.width=160;page.height=160;
    brush.fillStyle="#f1e9cc";brush.fillRect(0,0,160,160);
    brush.strokeStyle="#3f7099";brush.lineWidth=3.5;brush.strokeRect(4,4,152,152);
    brush.fillStyle="#547da2";
    if(wave){
      brush.beginPath();brush.moveTo(6,129);brush.bezierCurveTo(57,25,109,113,154,69);brush.lineTo(154,154);brush.lineTo(6,154);brush.fill();
    }else{
      for(let index=0;index<6;index++){
        const angle=index*Math.PI/3;
        brush.beginPath();brush.ellipse(80+Math.cos(angle)*30,80+Math.sin(angle)*30,28,8,angle,0,Math.PI*2);brush.fill();
      }
      brush.strokeStyle="#7da5bc";brush.beginPath();brush.arc(80,80,51,0,Math.PI*2);brush.stroke();
    }
    const texture=new THREE.CanvasTexture(page);
    texture.colorSpace=THREE.SRGBColorSpace;
    return new THREE.MeshLambertMaterial({map:texture});
  }
  const A=glaze(false), B=glaze(true);
  const tiles=[];
  for(let row=0;row<5;row++) for(let col=0;col<9;col++){
    const hinge=group((col-4)*.70,(row-2)*.70,.08);
    box(.67,.67,.115,"#b4b09b",0,0,0,hinge);
    mesh(new THREE.PlaneGeometry(.655,.655),A,0,0,.061,hinge);
    mesh(new THREE.PlaneGeometry(.655,.655),B,0,0,-.061,hinge).rotation.y=Math.PI;
    tiles.push({hinge,start:.45+col*.42+row*.08});
  }
  box(7.08,4.10,.12,"#8c9ba1",0,0,-.20);
  function pose(t){
    tiles.forEach(({hinge,start})=>hinge.rotation.y=Math.PI*ease(t,start,start+1.20));
    view(.25*Math.sin(t*.50),.37,9.5,0,0,0);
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
