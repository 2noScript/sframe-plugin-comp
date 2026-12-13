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
  scene.background = new THREE.Color("#a48696");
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

  const face=new THREE.MeshPhongMaterial({color:"#a9a573",shininess:12});
  box(11,.24,6,"#a88a84",0,-.14,0);
  cylinder(.82,.57,1.07,"#ae706e",0,.53,0);
  cylinder(.74,.74,.041,"#6b514f",0,1.08,0);
  const stem=group(0,1.08,0);
  cylinder(.081,.11,1.48,"#718b73",0,.68,0,stem);
  ball(.66,face,0,1.48,0,stem).scale.y=.88;
  for(const offset of [-1,1]){
    const leaf=ball(.35,"#82a17c",.45*offset,.62,0,stem);
    leaf.scale.set(1.55,.43,.73);
    leaf.rotation.z=offset*.52;
    ball(.083,"#5a4a64",offset*.21,1.53,.561,stem);
  }
  torus(.155,.028,"#755470",0,1.35,.61,stem,Math.PI).rotation.z=Math.PI;
  const page=document.createElement("canvas");page.width=250;page.height=240;
  const pen=page.getContext("2d");
  const calendar=new THREE.CanvasTexture(page);calendar.colorSpace=THREE.SRGBColorSpace;
  const card=mesh(new THREE.PlaneGeometry(1.43,1.38),new THREE.MeshLambertMaterial({map:calendar}),2.4,1.22,0);
  function pose(t){
    const wilt=ease(t,1.50,4.7);
    stem.rotation.z=-.43*wilt+.19*Math.sin(t*3)*wilt;
    face.color.set("#a9a573").lerp(new THREE.Color("#e2b575"),wilt);
    const day=Math.min(8,1+Math.floor(t*1.4));
    pen.fillStyle="#edcead";pen.fillRect(0,0,250,240);
    pen.fillStyle="#ab687b";pen.fillRect(0,0,250,48);
    pen.fillStyle="#675370";pen.font="bold 110px serif";pen.textAlign="center";pen.fillText(String(day),125,175);
    calendar.needsUpdate=true;card.rotation.y=.20*Math.sin(t*4.7);
    view(3.7,2.82,8.8,.38,1.26,0);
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
