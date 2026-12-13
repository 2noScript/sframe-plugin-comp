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
  scene.background = new THREE.Color("#735766");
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

  const stock=document.createElement("canvas");stock.width=320;stock.height=240;
  const print=stock.getContext("2d");
  print.fillStyle="#a38170";print.fillRect(0,0,320,240);
  for(let i=0;i<390;i++){
    print.strokeStyle=i%2?"#ab8a76":"#98776c";print.beginPath();
    print.moveTo(0,i*.62);
    print.bezierCurveTo(100,i*.62+5,155,i*.62-7,320,i*.62);
    print.stroke();
  }
  const texture=new THREE.CanvasTexture(stock); texture.colorSpace=THREE.SRGBColorSpace;
  box(15,.14,8,new THREE.MeshLambertMaterial({map:texture}),0,-.10,0);
  const home=group(0,0,0);
  box(2.41,1.2,1.90,"#d3a784",0,.60,0,home);
  const left=group(0,1.82,0,home),right=group(0,1.82,0,home);
  box(1.45,.067,2.11,"#778d78",-.725,0,0,left);
  box(1.45,.067,2.11,"#91a086",.725,0,0,right);
  const window=new THREE.MeshBasicMaterial({color:"#f8c883"});
  for(const x of [-.65,.62])box(.43,.45,.028,window,x,.73,.97,home);
  box(.43,.64,.037,"#886c71",0,.32,.97,home);
  const bird=group(0,0,0);
  for(const direction of [-1,1]){
    const wing=mesh(new THREE.ConeGeometry(.38,.73,3),matte("#e6bc9f"),.23*direction,0,0,bird);
    wing.rotation.z=Math.PI/2*direction;
  }
  const lamp=new THREE.SpotLight("#ffcd89",22,14,Math.PI/4,.55);
  lamp.position.set(-2.4,5.11,2.1);scene.add(lamp);
  function pose(t){
    const fold=ease(t,.34,3.65);
    home.position.y=-.48*(1-fold);
    left.rotation.z=mix(-.93,.47,fold);right.rotation.z=mix(.93,-.47,fold);
    const flight=ease(t,3.40,5.9);
    bird.position.set(-3.7+7.2*flight,1.05+1.84*flight,1.35-flight*.49);
    bird.rotation.x=Math.sin(t*8)*.18;
    view(4.22,4.25-1.2*fold,9.3,0,1.0,0);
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
