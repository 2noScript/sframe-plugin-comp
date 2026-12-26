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
  scene.background = new THREE.Color("#654b5f");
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

  const tablet=document.createElement("canvas");tablet.width=640;tablet.height=390;
  const ink=tablet.getContext("2d"),texture=new THREE.CanvasTexture(tablet);texture.colorSpace=THREE.SRGBColorSpace;
  box(14,.16,9,"#674d5c",0,-.14,0);
  const body=group(0,1.19,0);
  box(5.4,3.25,.29,"#ab766a",0,0,0,body);
  mesh(new THREE.PlaneGeometry(5.20,3.04),new THREE.MeshLambertMaterial({map:texture}),0,0,.157,body);
  const pen=group(2.01,.10,.55,body);
  cylinder(.034,.07,1.43,"#d2a276",0,0,0,pen);
  pen.rotation.z=-.75;
  function pose(t){
    ink.fillStyle="#b8796a";ink.fillRect(0,0,640,390);
    for(let i=0;i<2500;i++){
      ink.fillStyle=i%4?"#ad7068":"#ca8974";ink.fillRect(random(i)*640,random(i+3958)*390,1.3,1.1);
    }
    const lines=["Bạn nhận bản khắc chưa?","Tôi thấy dấu trên đất rồi.","Giữ lại đến ngày mai nhé.","Đã xem"];
    ink.font="25px Georgia";
    for(let i=0;i<4;i++){
      const p=ease(t,.45+i*.85,1.52+i*.95);
      const x=i%2?179:55,y=55+i*76;
      ink.fillStyle="#98615e";ink.fillRect(x,y,p*378,48);
      ink.fillStyle="#ecc397";ink.fillText(lines[i].slice(0,Math.round(p*lines[i].length)),x+13,y+32);
    }
    texture.needsUpdate=true;
    body.rotation.x=-.65+.12*ease(t,0,5.9);
    pen.position.x=.80+1.55*ease(t,2.95,5.56);
    pen.position.y=-1.03*ease(t,1.4,4.8);
    view(3.62,3.78,8.6,0,1.1,0);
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
