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
  scene.background = new THREE.Color("#866b70");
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

  const glaze=shader(`void main(){
    vec3 n=normalize(vDirection);
    float rim=.38+.62*max(0.,dot(n,normalize(vec3(-.5,.6,.8))));
    float dashes=.34+.66*pow(.5+.5*sin(vSurface.x*100.+sin(vSurface.y*58.)*1.5),8.);
    float seam=(1.-smoothstep(.007,.034,min(vSurface.x,1.-vSurface.x)))*smoothstep(2.4,4.45,seconds)*dashes;
    gl_FragColor=vec4(mix(tint*rim,accent,seam*.97),1.);
    #include <colorspace_fragment>
  }`,"#c0b8a7","#f8c779");
  box(15,.25,8,"#766268",0,-.16,0);
  const bowlProfile=[[.40,.19],[.46,.20],[.65,.29],[.98,.46],[1.23,.75],[1.40,1.14],[1.48,1.57],[1.43,1.56],[1.34,1.17],[1.18,.78],[.91,.52],[.62,.38],[.38,.34]]
    .map(([x,y])=>new THREE.Vector2(x,y));
  const pieces=Array.from({length:7},(_,index)=>{
    const angle=index*Math.PI*2/7;
    const geometry=new THREE.LatheGeometry(bowlProfile,14,angle,Math.PI*2/7);
    const shard=mesh(geometry,glaze);
    return {angle,shard,depth:.6+random(index+23)};
  });
  const tea=cylinder(1.06,1.06,.03,"#a8ab72",0,.70,0);
  function pose(t){
    pieces.forEach(({angle,shard,depth},i)=>{
      const p=1-ease(t,.20+i*.18,3.36+i*.17);
      shard.position.set(Math.cos(angle)*p*2.19,p*depth,Math.sin(angle)*p*1.92);
      shard.rotation.set(p*(i%2 ? 1:-1)*.54,0,p*.29);
    });
    tea.visible=t>4.63;
    tea.scale.setScalar(.03+.97*ease(t,4.63,5.88));
    view(4.81-1.18*ease(t,0,5.9),3.63,9.99,0,.90,0);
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
