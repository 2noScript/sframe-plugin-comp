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
  scene.background = new THREE.Color("#a39c9d");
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

  const paving=document.createElement("canvas");paving.width=720;paving.height=440;
  const guide=paving.getContext("2d");
  guide.fillStyle="#b3a9a4";guide.fillRect(0,0,720,440);guide.strokeStyle="#948a8d";
  for(let x=0;x<720;x+=90){guide.beginPath();guide.moveTo(x,0);guide.lineTo(x,440);guide.stroke();}
  for(let y=0;y<440;y+=60){guide.beginPath();guide.moveTo(0,y);guide.lineTo(720,y);guide.stroke();}
  guide.fillStyle="#e7d5b3";
  for(const x of [315,349]){guide.beginPath();guide.ellipse(x,360,7,14,-.19,0,Math.PI*2);guide.fill();}
  guide.strokeStyle="#e9d5b5";guide.lineWidth=3.5;
  guide.beginPath();guide.moveTo(431,344);guide.lineTo(431,299);guide.lineTo(421,314);guide.moveTo(431,299);guide.lineTo(442,313);guide.stroke();
  const texture=new THREE.CanvasTexture(paving);texture.colorSpace=THREE.SRGBColorSpace;
  box(14,.16,9,new THREE.MeshLambertMaterial({map:texture}),0,-.14,0);
  box(6.15,.11,4.24,"#737c8d",0,.015,-.47);
  box(5.88,.12,3.98,"#636b81",0,.043,-.47);
  const bars=[.75,1.18,1.73,2.46].map((height,i)=>{
    const bar=box(.78,height,1.20,["#ff8fb1","#ffb36b","#7be0c3","#ffe66b"][i],-1.70+i*1.15,.05,-.45);
    return {bar,height};
  });
  // Chalk sticks lying on concrete
  cylinder(.09, .09, 1.1, "#ff8fb1", -3.4, .06, 2.2).rotation.set(0.1, 0.4, Math.PI / 2);
  cylinder(.09, .09, 1.0, "#7cb7ff", 3.1, .06, 2.1).rotation.set(-0.1, -0.35, Math.PI / 2);
  cylinder(.09, .09, 0.9, "#ffe66b", 2.4, .06, 2.6).rotation.set(0.05, 0.6, Math.PI / 2);
  function pose(t){
    const perspective=ease(t,.31,5.66);
    bars.forEach(({bar,height},index)=>{
      const heightScale=.03+.97*ease(t,.72+index*.42,3.64+index*.37);
      bar.scale.y=heightScale;bar.position.y=.1+height*heightScale/2;
    });
    view(7.22-4.94*perspective,4.1+2.77*perspective,9.95,0,.55,-.55);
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
