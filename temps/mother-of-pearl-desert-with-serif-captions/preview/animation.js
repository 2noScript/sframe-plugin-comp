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
  scene.background = new THREE.Color("#977995");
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

  const pearl=shader(`void main(){
    vec3 n=normalize(vDirection);
    float band=.5+.5*sin(16.*vSurface.x+10.*vSurface.y+seconds*.7+n.x*6.);
    vec3 tone=mix(tint,accent,band*.7+.22);
    float sheen=pow(max(0.,dot(n,normalize(vec3(.15,.5,.8)))),12.);
    gl_FragColor=vec4(tone+vec3(.19,.12,.16)*sheen,1.);
    #include <colorspace_fragment>
  }`,"#b18dba","#f8c8b2");
  const sand=new THREE.PlaneGeometry(24,19,90,68);
  sand.rotateX(-Math.PI/2);
  const position=sand.attributes.position;
  for(let i=0;i<position.count;i++){
    const x=position.getX(i), z=position.getZ(i);
    position.setY(i,Math.sin(x*.9+z*.62)*.48+Math.cos(x*.57-z*.76)*.68);
  }
  sand.computeVertexNormals();
  mesh(sand,pearl);
  const moon=ball(1.48,new THREE.MeshBasicMaterial({color:"#f4cfb3"}),4.1,4.72,-8.8);
  moon.scale.y=.93;
  const ship=group(-5,2.8,-2.1);
  ball(.72,"#c4b6c8",0,.10,0,ship).scale.set(1.20,.36,1);
  cylinder(.42,.83,.21,pearl,0,-.03,0,ship,48);
  torus(.78,.042,"#f5d7ac",0,-.10,0,ship).rotation.x=Math.PI/2;
  const beam=shader(`void main(){
    float pulse=.67+.33*sin(vSurface.y*29.-seconds*4.);
    gl_FragColor=vec4(accent,pow(1.-vSurface.y,2.)*pulse*.34);
    #include <colorspace_fragment>
  }`,"#9a6fbb","#f9d899",{transparent:true});
  cylinder(.108,1.07,2.90,beam,0,-1.55,0,ship,48);
  const cue=root.querySelector("[data-beat]");
  function pose(t){
    const drift=ease(t,0,5.94);
    ship.position.set(mix(-4.2,3.35,drift),2.85+Math.sin(drift*Math.PI)*.64,-3.26+drift*.79);
    ship.rotation.z=.07*Math.sin(t*2);
    cue.textContent=t<1.56?"Gió trôi":t<3.32?"qua cồn cát":"có ánh ngọc";
    view(.54,2.95+.48*drift,10.4,0,1.44,-2.65);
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
