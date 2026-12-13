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
  scene.background = new THREE.Color("#402743");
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

  const fire=shader(`void main(){
    vec2 p=(vSurface-.5)*2.;
    float spin=atan(p.y,p.x);
    float radius=length(p);
    float noise=.10*sin(spin*13.+seconds*4.)+.075*sin(spin*24.-seconds*2.);
    float brightness=(1.-smoothstep(.17,.88,radius+noise))+.15*sin(radius*51.-seconds*7.);
    gl_FragColor=vec4(mix(tint,accent,clamp(brightness,0.,1.)),1.);
    #include <colorspace_fragment>
  }`,"#472641","#f5a45d");
  mesh(new THREE.PlaneGeometry(14,8),fire,0,2.0,-3.8);
  const cloth=document.createElement("canvas");cloth.width=256;cloth.height=128;
  const ink=cloth.getContext("2d");
  ink.fillStyle="#eadbc3";ink.fillRect(0,0,256,128);
  for(let row=0;row<8;row++){
    ink.fillStyle=row%2?"#a95464":"#ddb18e";ink.fillRect(0,10+row*14,256,5);
  }
  const texture=new THREE.CanvasTexture(cloth);texture.colorSpace=THREE.SRGBColorSpace;
  const textile=new THREE.MeshLambertMaterial({map:texture});
  const sock=group(0,1.64,0);
  cylinder(.42,.38,1.53,textile,-.24,.27,0,sock);
  ball(.40,textile,-.24,-.37,0,sock);
  ball(.41,textile,.34,-.54,0,sock).scale.x=1.63;
  torus(.365,.071,"#efd2a7",-.24,1.04,0,sock).rotation.x=Math.PI/2;
  const cue=root.querySelector("[data-beat]");
  function pose(t){
    sock.rotation.set(t*.39,-t*.65,-.31+.24*Math.sin(t*1.6));
    sock.position.y=1.51+.27*Math.sin(t*1.3);
    cue.textContent=t<3.8?"SAU CÚ QUAY ĐỊNH MỆNH":"SUẤT CHIẾU TỐI NAY";
    view(2.18,2.29,8.16,0,1.66,0);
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
