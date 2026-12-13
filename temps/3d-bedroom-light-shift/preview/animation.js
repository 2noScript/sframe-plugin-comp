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
  scene.background = new THREE.Color("#413959");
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

  const wall=shader(`void main(){
    vec2 light=vec2(.31+.24*sin(seconds*.60),.27+.38*smoothstep(.6,4.2,seconds));
    float halo=exp(-8.*length((vSurface-light)*vec2(1.2,.8)));
    float rim=.22+.78*smoothstep(.0,.16,vSurface.y);
    gl_FragColor=vec4(mix(tint*rim,accent,halo*.84),1.);
    #include <colorspace_fragment>
  }`,"#596187","#e9af7b");
  box(12,.20,8,"#92768c",0,-.12,0);
  box(12,4.9,.24,wall,0,2.45,-3.25);
  box(.25,4.9,8,"#5e506c",-5.75,2.45,0);
  box(3.5,.72,2,"#805668",-1.65,.36,-.47);
  box(3.54,.32,2.02,"#dbc29f",-1.65,.80,-.47);
  box(2.58,.16,2.08,"#786d9d",-1.11,1.00,-.47);
  box(.58,.21,1.83,"#e1c9b4",-3.01,1.04,-.48);
  box(2.05,1.35,.14,"#26334f",2.45,2.84,-3.12);
  box(.09,1.39,.15,"#8f7088",2.45,2.84,-3.03);
  box(2.12,.085,.15,"#8f7088",2.45,2.85,-3.03);
  const moon=ball(.34,"#e4d7ae",2.94,3.1,-3.01);
  moon.scale.z=.1;
  box(1.26,.63,1.08,"#a65765",2.56,.31,1.17);
  const lid=box(1.27,.12,1.08,"#ca7f7e",2.56,.66,.75);
  const bug=ball(.125,new THREE.MeshBasicMaterial({color:"#ffe19c"}),2.59,.66,1.18);
  const point=new THREE.PointLight("#ffd69b",8.6,6);
  scene.add(point);
  function pose(t){
    const fly=ease(t,.70,4.95);
    lid.rotation.x=-.61*ease(t,.39,1.2);
    bug.position.set(2.55-3.3*fly,.72+2.65*fly+.22*Math.sin(t*4.4),1.21-2.55*fly);
    point.position.copy(bug.position);
    wall.uniforms.accent.value.set("#e2ad7b").lerp(new THREE.Color("#94c4dd"),ease(t,2.8,5.68));
    view(5.6-1.7*fly,3.55,10.5,0,1.6,-.79);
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
