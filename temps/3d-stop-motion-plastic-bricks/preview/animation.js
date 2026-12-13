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
  scene.background = new THREE.Color("#6a6888");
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

  const plastic=shader(`void main(){
    vec3 n=normalize(vDirection);
    float light=.35+.65*max(0.,dot(n,normalize(vec3(-.6,.5,.8))));
    float shine=pow(max(0.,dot(n,normalize(vec3(-.3,.4,.8)))),21.);
    gl_FragColor=vec4(tint*light+accent*shine*.67,1.);
    #include <colorspace_fragment>
  }`,"#cf796d","#fbe1a8");
  box(14,.23,8,"#967871",0,-.16,0);
  box(6.30,.22,4.48,"#6c987a",0,.05,.25);
  for(let x=0;x<11;x++) for(let z=0;z<8;z++){
    cylinder(.11,.11,.08,"#88a677",-.5*10+x*.5,.19,-1.55+z*.50,scene,12);
  }
  const brickData=[
    [-.61,.39,0,1.0,.38,.74,"#80aeb6"],[.61,.39,0,1,.38,.74,"#80aeb6"],
    [-.59,.84,0,.67,.56,.59,"#d29d72"],[.59,.84,0,.67,.56,.59,"#d29d72"],
    [0,1.52,0,1.83,.85,.77,plastic],[0,2.39,0,1.14,.72,.71,"#e7b88b"],
    [-1.19,1.45,0,.50,.66,.58,"#b488a7"],[1.19,1.45,0,.50,.66,.58,"#b488a7"]
  ];
  const parts=brickData.map(([x,y,z,w,h,d,material])=>{
    const piece=group(x,y,z);
    box(w,h,d,material,0,0,0,piece);
    cylinder(.12,.12,.105,material,-w*.23,h*.5+.05,0,piece,20);
    cylinder(.12,.12,.105,material,w*.23,h*.5+.05,0,piece,20);
    return {piece,x,y,z};
  });
  for(const x of [-.20,.20]) box(.13,.14,.035,"#544c6a",x,.06,.37,parts[5].piece);
  function pose(t){
    const step=Math.floor(12*t)/12;
    parts.forEach(({piece,x,y,z},index)=>{
      const p=1-ease(step,.10+index*.39,1.08+index*.56);
      piece.position.set(x+(index%2 ? 1:-1)*2.6*p,y+3.6*p,z-.67*p);
      piece.rotation.set(p*.79,p*1.25,p*(-.86+index*.25));
    });
    view(4.95-1.2*ease(t,.1,5.86),3.92,9.6,0,1.29,0);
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
