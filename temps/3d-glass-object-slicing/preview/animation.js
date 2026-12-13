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
  scene.background = new THREE.Color("#342a37");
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

  const timber=shader(`void main(){
    float grain=sin(vSurface.x*240.+7.*sin(vSurface.y*14.))*.5+.5;
    float shafts=pow(max(0.,sin(length((vSurface-vec2(.54,.54))*vec2(1.,.68))*165.-seconds*3.)),8.);
    float glow=exp(-length((vSurface-.54)*vec2(7.,5.)))*shafts;
    gl_FragColor=vec4(mix(tint,accent,grain*.17+glow*.70),1.);
    #include <colorspace_fragment>
  }`,"#59393b","#edbc70");
  box(15,.22,9,timber,0,-.14,0);
  const glass=shader(`void main(){
    vec3 n=normalize(vDirection);
    float edge=pow(1.-abs(n.z),2.);
    float segment=pow(.5+.5*sin(68.*vSurface.x),9.)*.38;
    float glint=pow(max(0.,dot(n,normalize(vec3(.44,.7,.62)))),18.);
    gl_FragColor=vec4(mix(tint,accent,min(.98,edge*.62+segment+glint*.6)),.32+.52*edge+.16*glint);
    #include <colorspace_fragment>
  }`,"#ed984e","#fff1be",{transparent:true});
  const fruit=group(0,1.11,.11);
  const halfA=mesh(new THREE.SphereGeometry(1.11,48,32,0,Math.PI),glass,0,0,0,fruit);
  const halfB=mesh(new THREE.SphereGeometry(1.11,48,32,Math.PI,Math.PI),glass,0,0,0,fruit);
  const slice=torus(.97,.055,"#ecc186",0,0,0,fruit);
  const steel=new THREE.MeshPhongMaterial({color:"#b4cad1",shininess:105,specular:"#ffffff"});
  const blade=group(0,2.45,.40);
  box(2.90,.43,.085,steel,0,0,0,blade);
  box(1.40,.33,.23,"#604451",1.86,.07,0,blade);
  function pose(t){
    const cut=ease(t,.80,2.55);
    const separate=ease(t,2.85,4.75);
    blade.position.set(.12,3.66-2.4*cut+.47*separate,.24);
    blade.rotation.z=-.18+.24*cut;
    fruit.rotation.y=-.35+.35*separate;
    halfA.position.x=-.38*separate;
    halfB.position.x=.86*separate;
    halfB.rotation.y=.68*separate;
    slice.position.set(.86*separate,0,.14);
    slice.rotation.y=.68*separate;
    view(4.8,3.6,9.1,.45,.95,0);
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
